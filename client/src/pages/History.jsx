import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const History = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/medicines');
        setMedicines(data);
        setError('');
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load history');
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const historyItems = useMemo(() => {
    return medicines
      .flatMap((medicine) =>
        medicine.logs.map((log) => ({
          id: `${medicine._id}-${log.date}`,
          medicineName: medicine.medicineName,
          status: log.status,
          date: new Date(log.date),
        }))
      )
      .sort((a, b) => b.date - a.date);
  }, [medicines]);

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 md:px-8 xl:px-12">
      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-8">
          <Navbar title="Medicine History" />

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200">
            <h2 className="text-2xl font-semibold text-white">Taken & Missed Logs</h2>
            <p className="mt-2 text-sm text-slate-400">Sorted by the most recent actions so you can review your adherence.</p>

            {loading ? (
              <div className="mt-8"><Loader /></div>
            ) : error ? (
              <div className="mt-6 rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</div>
            ) : historyItems.length ? (
              <div className="mt-8 space-y-4">
                {historyItems.map((item) => (
                  <div key={item.id} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-lg font-semibold text-white">{item.medicineName}</p>
                        <p className="text-sm text-slate-400">{item.date.toLocaleString()}</p>
                      </div>
                      <span className={`rounded-full px-4 py-2 text-sm font-semibold ${item.status === 'taken' ? 'bg-emerald-500 text-slate-950' : 'bg-rose-500 text-white'}`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-10 text-center text-slate-500">
                No history logs yet. Mark a medicine as taken or missed to populate the history.
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default History;
