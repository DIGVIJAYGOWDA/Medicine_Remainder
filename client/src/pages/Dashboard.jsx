import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import MedicineCard from '../components/MedicineCard';
import Loader from '../components/Loader';
import { FaPlusCircle, FaUpload } from 'react-icons/fa';
import { filterMedicines, getStatusCounts, getTodayMedicines } from '../utils/helpers';

const Dashboard = () => {
  const { user } = useAuth();
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [error, setError] = useState('');

  const loadMedicines = async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/medicines');
      setMedicines(data);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load medicines');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMedicines();
  }, []);

  useEffect(() => {
    const requestPermission = async () => {
      if ('Notification' in window && Notification.permission !== 'granted') {
        await Notification.requestPermission();
      }
    };
    requestPermission();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      if (!('Notification' in window) || Notification.permission !== 'granted') return;
      const now = new Date();
      medicines.forEach((medicine) => {
        const reminderHour = medicine.reminderTime.split(':')[0];
        const reminderMinute = medicine.reminderTime.split(':')[1];
        const reminderDate = new Date();
        reminderDate.setHours(reminderHour, reminderMinute, 0, 0);
        const diff = Math.abs(now - reminderDate);
        if (medicine.takenStatus === 'pending' && diff < 60 * 1000) {
          new Notification('Medicine Reminder', {
            body: `${medicine.medicineName} at ${medicine.reminderTime}`,
          });
        }
      });
    }, 60000);

    return () => clearInterval(timer);
  }, [medicines]);

  const stats = useMemo(() => getStatusCounts(medicines), [medicines]);
  const todayMedicines = useMemo(() => getTodayMedicines(medicines), [medicines]);
  const filteredMedicines = useMemo(() => filterMedicines(medicines, search, filter), [medicines, search, filter]);

  const handleToggleStatus = async (id, status) => {
    try {
      await api.patch(`/medicines/${id}/taken`, { takenStatus: status });
      loadMedicines();
    } catch (err) {
      setError(err.response?.data?.message || 'Status update failed');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 md:px-8 xl:px-12">
      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-8">
          <Navbar title={`Hello, ${user?.name}`} />

          {/* Upload Medicine CTA Section */}
          <section className="rounded-3xl border border-brand-500/20 bg-gradient-to-r from-brand-500/10 to-slate-100 p-8 shadow-xl shadow-brand-200">
            <div className="flex flex-col items-center text-center md:flex-row md:items-center md:justify-between md:text-left">
              <div className="mb-6 md:mb-0 md:flex-1">
                <h2 className="text-2xl font-bold text-brand-300 mb-2">Ready to Set Up Medicine Reminders?</h2>
                <p className="text-slate-400 max-w-md">
                  Upload your medicine images and set up personalized reminders in one quick step.
                  Never miss a dose again!
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/upload"
                  className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700 transition-colors"
                >
                  <FaUpload className="h-4 w-4" />
                  Upload Medicine
                </Link>
                <Link
                  to="/add"
                  className="flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                >
                  <FaPlusCircle className="h-4 w-4" />
                  Add Manually
                </Link>
              </div>
            </div>
          </section>

          <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Total medicines</p>
              <p className="mt-4 text-4xl font-semibold text-slate-900">{stats.total}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Taken</p>
              <p className="mt-4 text-4xl font-semibold text-emerald-600">{stats.taken}</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Missed</p>
              <p className="mt-4 text-4xl font-semibold text-rose-600">{stats.missed}</p>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/40">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Today’s medicines</p>
              <p className="mt-4 text-xl font-semibold text-white">{todayMedicines.length}</p>
              <p className="mt-2 text-sm text-slate-400">Medicines scheduled for today are surfaced here for quick reference.</p>
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-900 p-6 shadow-xl shadow-slate-950/40">
              <p className="text-sm uppercase tracking-[0.28em] text-slate-400">Upcoming reminders</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {todayMedicines.slice(0, 3).map((medicine) => (
                  <li key={medicine._id} className="rounded-2xl bg-slate-950 p-4">
                    <p className="font-semibold text-white">{medicine.medicineName}</p>
                    <p>{medicine.reminderTime} • {medicine.frequency}</p>
                  </li>
                ))}
                {!todayMedicines.length && <li className="text-slate-500">No reminders scheduled for today.</li>}
              </ul>
            </div>
          </section>

          <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-white">Your medicine schedule</h2>
                <p className="mt-2 text-sm text-slate-400">Search and filter reminders for today and upcoming doses.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-400 sm:w-72"
                  placeholder="Search medicines..."
                />
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-400 sm:w-56"
                >
                  <option value="all">All</option>
                  <option value="taken">Taken</option>
                  <option value="missed">Missed</option>
                  <option value="upcoming">Upcoming</option>
                </select>
              </div>
            </div>

            {error && <div className="mt-6 rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</div>}

            <div className="mt-6 space-y-4">
              {loading ? (
                <Loader />
              ) : filteredMedicines.length ? (
                filteredMedicines.map((medicine) => (
                  <MedicineCard key={medicine._id} medicine={medicine} onToggleStatus={handleToggleStatus} />
                ))
              ) : (
                <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
                  No medicines found for these filters.
                </div>
              )}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
