import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Signup({ login }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', {
        name, email, password,
      });

      login(data.user, data.token);
      toast.success('Account created successfully! 🎉');
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Server error. Make sure backend is running.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 bg-[#050B14]">
      <div className="w-full max-w-md bg-white/[0.03] border border-white/5 rounded-2xl p-10 backdrop-blur-sm">
        <div className="text-center mb-7">
          <h2 className="text-3xl font-bold text-slate-100 mb-1.5">Create Account</h2>
          <p className="text-slate-400">Join MaVi Solution today</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-400">Full Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your full name" required className="px-4 py-3 bg-white/[0.04] border border-white/10 rounded-lg text-slate-100 text-sm outline-none focus:border-[#2E7CF6] transition-colors placeholder:text-slate-500" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-400">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" required className="px-4 py-3 bg-white/[0.04] border border-white/10 rounded-lg text-slate-100 text-sm outline-none focus:border-[#2E7CF6] transition-colors placeholder:text-slate-500" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-slate-400">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Create a password" required minLength={6} className="px-4 py-3 bg-white/[0.04] border border-white/10 rounded-lg text-slate-100 text-sm outline-none focus:border-[#2E7CF6] transition-colors placeholder:text-slate-500" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 mt-2 text-base font-semibold bg-gradient-to-br from-[#2E7CF6] to-[#42E695] text-white rounded-lg hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/30 transition-all cursor-pointer disabled:opacity-50">
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>

        <p className="text-center mt-5 text-slate-400 text-sm">
          Already have an account? <Link to="/login" className="text-[#2E7CF6] font-semibold hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
