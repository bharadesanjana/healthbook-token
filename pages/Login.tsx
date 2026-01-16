
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginWithGoogle, loginDemoUser, getCurrentUser } from '../services/mockBackend';

// ---------------------------------------------------------
// CONFIGURATION: GOOGLE LOGIN
// ---------------------------------------------------------
// 1. Go to Google Cloud Console > Credentials
// 2. Create an OAuth 2.0 Client ID (Web Application)
// 3. Add "http://localhost:3000" to "Authorized JavaScript origins"
// 4. Paste the Client ID below:
const GOOGLE_CLIENT_ID = "1004610592360-46bp275f84sgk3ecfu3msvngt1n6flhh.apps.googleusercontent.com";
// ---------------------------------------------------------

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState(false);

  // Check if configuration is missing. Treat empty or obvious placeholder values as missing.
  const isConfigMissing = !GOOGLE_CLIENT_ID || GOOGLE_CLIENT_ID.trim() === "" || GOOGLE_CLIENT_ID.includes("YOUR_") || GOOGLE_CLIENT_ID.toUpperCase().includes("PLACEHOLDER");

  useEffect(() => {
    // If already logged in, redirect
    if (getCurrentUser()) {
        navigate('/hospitals');
        return;
    }

    if (isConfigMissing) {
        console.warn("Google Client ID is missing. Google Button will be hidden.");
        return;
    }

    // Initialize Google Identity Services
    const initializeGoogleSignIn = () => {
      if (window.google && window.google.accounts) {
        try {
            window.google.accounts.id.initialize({
              client_id: GOOGLE_CLIENT_ID,
              callback: handleCredentialResponse,
              auto_select: false,
              cancel_on_tap_outside: false
            });

            const buttonDiv = document.getElementById("googleButtonDiv");
            if (buttonDiv) {
                window.google.accounts.id.renderButton(
                    buttonDiv,
                    { 
                        theme: "outline", 
                        size: "large", 
                        type: "standard",
                        shape: "pill",
                        text: "signin_with",
                        logo_alignment: "left",
                        width: "280"
                    }
                );
            }
        } catch (e) {
            console.error("Error initializing Google Auth", e);
        }
      } else {
        // Retry if script hasn't loaded yet
        setTimeout(initializeGoogleSignIn, 500);
      }
    };

    initializeGoogleSignIn();
  }, [navigate, isConfigMissing]);

  const handleCredentialResponse = async (response: any) => {
    try {
        const user = await loginWithGoogle(response.credential);
        if (user) {
            navigate('/hospitals');
        }
    } catch (err) {
        console.error("Login Failed", err);
        setError("Authentication failed. Please try again.");
    }
  };

  const handleDemoLogin = async () => {
    setLoading(true);
    await loginDemoUser();
    setLoading(false);
    navigate('/hospitals');
  };

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="w-full max-w-sm z-10 text-center">
        <div className="flex flex-col items-center mb-12">
          <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-teal-700 rounded-3xl flex items-center justify-center text-white font-bold text-4xl shadow-xl mb-6 transform rotate-3">
            HB
          </div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">HealthBook Token</h1>
          <p className="text-gray-500 text-base mt-2">Smart Healthcare Queue System</p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 flex flex-col justify-center">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Welcome Back</h2>
            
            {/* 1. GOOGLE SIGN IN */}
            {!isConfigMissing ? (
                <div className="flex justify-center w-full mb-4 min-h-[50px]">
                    <div id="googleButtonDiv" className="w-full flex justify-center"></div>
                </div>
            ) : (
                <div className="bg-orange-50 p-3 rounded-xl border border-orange-100 mb-4 text-left">
                    <p className="text-orange-800 text-xs font-bold mb-1">Developer Setup:</p>
                    <p className="text-orange-600 text-[10px] leading-tight">
                        To enable Google Login, replace <code>GOOGLE_CLIENT_ID</code> in <code>Login.tsx</code> with your Cloud Console ID.
                    </p>
                </div>
            )}

            {/* 2. DEMO LOGIN */}
            <button
                onClick={handleDemoLogin}
                disabled={loading}
                className="w-full bg-teal-600 text-white p-3 rounded-full font-bold shadow-md hover:bg-teal-700 active:scale-95 transition transform flex items-center justify-center space-x-2"
            >
               {loading ? <span>Loading...</span> : <span>Login as Demo User</span>}
            </button>

            {error && (
                <div className="mt-4 p-3 bg-red-50 text-red-600 text-xs rounded-lg">
                    {error}
                </div>
            )}

            {/* 3. SIGN UP LINK */}
            <div className="mt-6 border-t border-gray-100 pt-4">
                <p className="text-gray-400 text-xs mb-2">New patient?</p>
                <Link to="/signup" className="text-teal-600 font-bold text-sm hover:underline">
                    Create a Profile
                </Link>
            </div>
        </div>
        
        <div className="mt-8">
            <Link to="/account" className="text-xs text-gray-400 hover:text-gray-600 transition">
                Are you a staff member? Login here
            </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
