import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';

const initialState = {
  medicineName: '',
  dosage: '',
  frequency: 'Once a day',
  reminderTime: '08:00',
  startDate: new Date().toISOString().slice(0, 10),
  endDate: new Date(new Date().setDate(new Date().getDate() + 7)).toISOString().slice(0, 10),
  notes: '',
};

const AddEditMedicine = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [form, setForm] = useState(initialState);
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;
    const fetchMedicine = async () => {
      setLoading(true);
      try {
        const { data } = await api.get('/medicines');
        const medicine = data.find((item) => item._id === id);
        if (!medicine) {
          navigate('/');
          return;
        }
        setForm({
          medicineName: medicine.medicineName,
          dosage: medicine.dosage,
          frequency: medicine.frequency,
          reminderTime: medicine.reminderTime,
          startDate: medicine.startDate.slice(0, 10),
          endDate: medicine.endDate.slice(0, 10),
          notes: medicine.notes || '',
        });
      } catch (err) {
        setError('Failed to load medicine');
      } finally {
        setLoading(false);
      }
    };
    fetchMedicine();
  }, [id, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.medicineName || !form.dosage || !form.reminderTime) {
      setError('Name, dosage, and reminder time are required');
      return;
    }

    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (image) {
      formData.append('image', image);
    }

    try {
      setLoading(true);
      if (id) {
        await api.put(`/medicines/${id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      } else {
        await api.post('/medicines', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save medicine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 text-slate-900 md:px-8 xl:px-12">
      <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="space-y-8">
          <Navbar title={id ? 'Edit Medicine' : 'Add Medicine'} />

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200">
            {loading && <Loader />}
            <form onSubmit={handleSubmit} className="space-y-6">
              {error && <div className="rounded-2xl bg-rose-500/10 p-4 text-sm text-rose-200">{error}</div>}

              {/* Medicine Image Upload - Prominent */}
              <div className="space-y-4">
                <label className="block text-lg font-semibold text-brand-300">
                  Medicine Image (Optional)
                </label>
                <div className="flex items-center justify-center">
                  <div className="w-full max-w-md">
                    <label
                      htmlFor="medicine-image"
                      className="flex flex-col items-center justify-center w-full h-48 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-brand-400 transition-colors bg-slate-100 hover:bg-slate-50"
                    >
                      {image ? (
                        <div className="text-center">
                          <img
                            src={URL.createObjectURL(image)}
                            alt="Medicine preview"
                            className="w-24 h-24 object-cover rounded-lg mx-auto mb-4"
                          />
                          <p className="text-sm text-slate-400">Click to change image</p>
                        </div>
                      ) : (
                        <div className="text-center">
                          <div className="mx-auto h-12 w-12 text-slate-400 mb-4">
                            📷
                          </div>
                          <p className="text-lg font-medium text-slate-300 mb-2">Upload Medicine Photo</p>
                          <p className="text-sm text-slate-400">PNG, JPG up to 5MB</p>
                        </div>
                      )}
                    </label>
                    <input
                      id="medicine-image"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setImage(e.target.files[0])}
                      className="hidden"
                    />
                  </div>
                </div>
                <p className="text-sm text-slate-400 text-center">
                  Upload a photo of your medicine to make it easier to identify and set reminders
                </p>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-700">
                  Medicine Name *
                  <input
                    name="medicineName"
                    value={form.medicineName}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-700">
                  Dosage *
                  <input
                    name="dosage"
                    value={form.dosage}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-400"
                  />
                </label>
              </div>

              {/* Reminder Settings - Prominent */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-brand-300">Reminder Settings</h3>
                <p className="text-sm text-slate-400">
                  Set up when you want to be reminded to take this medicine
                </p>

                <div className="grid gap-6 lg:grid-cols-2">
                  <label className="block text-sm text-slate-700">
                    Frequency *
                    <select
                      name="frequency"
                      value={form.frequency}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-400"
                      required
                    >
                      <option value="daily">Daily</option>
                      <option value="twice-daily">Twice Daily</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                    </select>
                  </label>
                  <label className="block text-sm text-slate-300">
                    Reminder Time *
                    <input
                      type="time"
                      name="reminderTime"
                      value={form.reminderTime}
                      onChange={handleChange}
                      className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
                      required
                    />
                  </label>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <label className="block text-sm text-slate-300">
                  Start Date *
                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
                    required
                  />
                </label>
                <label className="block text-sm text-slate-300">
                  End Date (Optional)
                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-3xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none focus:border-brand-400"
                  />
                </label>
              </div>

              <label className="block text-sm text-slate-700">
                Notes
                <textarea
                  name="notes"
                  rows="4"
                  value={form.notes}
                  onChange={handleChange}
                  className="mt-2 w-full rounded-3xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none focus:border-brand-400"
                />
              </label>

              <button
                type="submit"
                disabled={loading}
                className="rounded-3xl bg-brand-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400 disabled:opacity-50"
              >
                {id ? 'Update Medicine & Reminder' : 'Add Medicine & Set Reminder'}
              </button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default AddEditMedicine;
