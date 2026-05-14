import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

function Profile({ user, token, updateUser, logout }) {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [editing, setEditing] = useState(false);

  // useEffect - runs when component loads
  useEffect(() => {
    if (!user) { navigate('/login'); }
    else { setName(user.name); setEmail(user.email); }
  }, [user]);

  if (!user) return null;

  // UPDATE - Update user profile
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.put('http://localhost:5000/api/auth/profile',
        { name, email },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      updateUser({ id: data.user._id, name: data.user.name, email: data.user.email });
      toast.success('Profile updated successfully! ✅');
      setEditing(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    }
  };

  // DELETE - Delete user account (with toast confirmation)
  const confirmDelete = () => {
    toast.warn(
      ({ closeToast }) => (
        <div>
          <p style={{ marginBottom: '10px', fontWeight: '600' }}>
            Are you sure you want to delete your account?
          </p>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              onClick={() => { closeToast(); handleDelete(); }}
              style={{
                padding: '6px 16px', background: '#ef4444', color: '#fff',
                border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600',
              }}
            >
              Yes, Delete
            </button>
            <button
              onClick={closeToast}
              style={{
                padding: '6px 16px', background: '#334155', color: '#fff',
                border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600',
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      { autoClose: false, closeOnClick: false }
    );
  };

  const handleDelete = async () => {
    try {
      await axios.delete('http://localhost:5000/api/auth/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });

      toast.success('Account deleted successfully');
      logout();
      navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete account');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 bg-[#050B14]">
      <div className="w-full max-w-md bg-white/[0.03] border border-white/5 rounded-2xl p-10 backdrop-blur-sm text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#2E7CF6] to-[#42E695] flex items-center justify-center mx-auto mb-4 text-3xl font-extrabold text-white">
          {user.name[0].toUpperCase()}
        </div>
        <div className="mb-7">
          <h2 className="text-3xl font-bold text-slate-100 mb-1.5">My Profile</h2>
          <p className="text-slate-400">Manage your MaVi account</p>
        </div>

        {editing ? (
          <form onSubmit={handleUpdate} className="flex flex-col gap-5">
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-sm font-semibold text-slate-400">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="px-4 py-3 bg-white/[0.04] border border-white/10 rounded-lg text-slate-100 text-sm outline-none focus:border-[#2E7CF6] transition-colors" />
            </div>
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-sm font-semibold text-slate-400">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="px-4 py-3 bg-white/[0.04] border border-white/10 rounded-lg text-slate-100 text-sm outline-none focus:border-[#2E7CF6] transition-colors" />
            </div>
            <button type="submit" className="w-full py-3 mt-2 font-semibold bg-gradient-to-br from-[#2E7CF6] to-[#42E695] text-white rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer">Save Changes</button>
            <button type="button" onClick={() => setEditing(false)} className="w-full py-3 font-medium border border-white/10 text-slate-100 rounded-lg hover:border-[#2E7CF6] transition-all cursor-pointer">Cancel</button>
          </form>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex justify-between px-4 py-3 bg-white/[0.03] border border-white/5 rounded-lg">
              <span className="text-slate-400 text-sm">Name</span>
              <span className="text-slate-100 font-semibold text-sm">{user.name}</span>
            </div>
            <div className="flex justify-between px-4 py-3 bg-white/[0.03] border border-white/5 rounded-lg">
              <span className="text-slate-400 text-sm">Email</span>
              <span className="text-slate-100 font-semibold text-sm">{user.email}</span>
            </div>
            <button onClick={() => setEditing(true)} className="w-full py-3 mt-2 font-semibold bg-gradient-to-br from-[#2E7CF6] to-[#42E695] text-white rounded-lg hover:-translate-y-0.5 hover:shadow-lg transition-all cursor-pointer">Edit Profile</button>
            <button onClick={confirmDelete} className="w-full py-3 font-medium border border-red-500 text-red-400 rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer">Delete Account</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Profile;
