import { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const Profile = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/auth/profile');
        setProfile(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 md:px-8 xl:px-12">
      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-8">
          <Navbar title="Profile" />

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200">
            <h2 className="text-2xl font-semibold text-white">Account details</h2>
            <p className="mt-2 text-sm text-slate-400">Manage your login profile and view account status.</p>

            {loading ? (
              <div className="mt-8"><Loader /></div>
            ) : error ? (
              <div className="mt-6 rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</div>
            ) : profile ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Name</p>
                  <p className="mt-3 text-xl font-semibold text-slate-900">{profile.name}</p>
                </div>
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Email</p>
                  <p className="mt-3 text-xl font-semibold text-slate-900">{profile.email}</p>
                </div>
              </div>
            ) : (
              <div className="mt-8 rounded-3xl border border-dashed border-slate-700 bg-slate-950 p-10 text-center text-slate-400">
                User profile data is unavailable.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Profile;
