
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../services/mockBackend';

const Signup: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [bloodGroup, setBloodGroup] = useState('');
  const [loading, setLoading] = useState(false);
  
  // State to show the generated ID
  const [successId, setSuccessId] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const user = await registerUser(name, phone, password, age, bloodGroup);
    setLoading(false);
    setSuccessId(user.id);
  };

  if (successId) {
    return (
        <div className="min-h-screen bg-teal-600 flex flex-col items-center justify-center p-6 text-center text-white">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6">
                <span className="text-4xl">✅</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">Account Created!</h2>
            <p className="text-teal-100 mb-8">Please save your unique Patient ID.</p>
            
            <div className="bg-white/10 p-6 rounded-2xl border border-teal-400 mb-8 w-full max-w-xs">
                <p className="text-xs uppercase tracking-widest opacity-80 mb-1">Your Patient ID</p>
                <p className="text-4xl font-mono font-bold">{successId}</p>
            </div>

            <button 
                onClick={() => navigate('/hospitals')}
                className="w-full max-w-xs bg-white text-teal-700 p-4 rounded-xl font-bold shadow-lg hover:bg-gray-100 transition"
            >
                Continue to App
            </button>
        </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col p-6 overflow-y-auto">
      <div className="flex items-center mb-8">
        <Link to="/" className="p-2 bg-white rounded-lg shadow-sm mr-4 text-gray-600">←</Link>
        <h1 className="text-xl font-bold text-gray-900">Create Profile</h1>
      </div>

      <form onSubmit={handleRegister} className="space-y-4 max-w-sm mx-auto w-full">
        <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Full Name</label>
            <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="John Doe"
            />
        </div>

        <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Mobile Number</label>
            <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="1234567890"
            />
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Age</label>
                <input
                    type="number"
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                    placeholder="30"
                />
            </div>
            <div>
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Blood Group</label>
                <select
                    required
                    value={bloodGroup}
                    onChange={(e) => setBloodGroup(e.target.value)}
                    className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                >
                    <option value="">Select</option>
                    <option value="A+">A+</option>
                    <option value="A-">A-</option>
                    <option value="B+">B+</option>
                    <option value="B-">B-</option>
                    <option value="O+">O+</option>
                    <option value="O-">O-</option>
                    <option value="AB+">AB+</option>
                    <option value="AB-">AB-</option>
                </select>
            </div>
        </div>

        <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1">Create Password</label>
            <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="••••••••"
            />
        </div>

        <button
            type="submit"
            disabled={loading}
            className="w-full bg-teal-600 text-white p-4 rounded-xl font-bold shadow-lg hover:bg-teal-700 mt-6 transition"
        >
            {loading ? 'Creating Profile...' : 'Register'}
        </button>
      </form>
    </div>
  );
};

export default Signup;
