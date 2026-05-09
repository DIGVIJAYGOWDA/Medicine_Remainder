import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Loader from '../components/Loader';
import { FaUpload, FaClock, FaCalendarAlt, FaImage } from 'react-icons/fa';

const UploadMedicine = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({
    medicineName: '',
    dosage: '',
    frequency: 'daily',
    reminderTime: '',
    startDate: '',
    endDate: '',
    notes: '',
    image: null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) { // 5MB limit
        setError('Image size should be less than 5MB');
        return;
      }
      setFormData(prev => ({ ...prev, image: file }));
      setError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.medicineName || !formData.dosage || !formData.reminderTime || !formData.startDate) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const submitData = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== null && formData[key] !== '') {
          submitData.append(key, formData[key]);
        }
      });

      const { data } = await api.post('/medicines', submitData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSuccess('Medicine uploaded successfully! Reminder set.');
      setFormData({
        medicineName: '',
        dosage: '',
        frequency: 'daily',
        reminderTime: '',
        startDate: '',
        endDate: '',
        notes: '',
        image: null,
      });

      // Reset file input
      const fileInput = document.getElementById('image-upload');
      if (fileInput) fileInput.value = '';

      // Navigate to dashboard after a short delay
      setTimeout(() => {
        navigate('/');
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload medicine');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-900">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="p-6">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-brand-300 mb-2">Upload Medicine for Reminder</h1>
              <p className="text-slate-400">Quickly upload a medicine and set up reminders in one step</p>
            </div>

            {error && (
              <div className="mb-6 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-red-400">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-6 rounded-lg border border-green-500/20 bg-green-500/10 p-4 text-green-400">
                {success}
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl shadow-slate-200">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Medicine Image Upload - Prominent */}
                <div className="space-y-4">
                  <label className="block text-lg font-semibold text-brand-300">
                    <FaImage className="inline mr-2" />
                    Medicine Image *
                  </label>
                  <div className="flex items-center justify-center">
                    <div className="w-full max-w-md">
                      <label
                        htmlFor="image-upload"
                        className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-brand-400 transition-colors bg-slate-100 hover:bg-slate-50"
                      >
                        {formData.image ? (
                          <div className="text-center">
                            <img
                              src={URL.createObjectURL(formData.image)}
                              alt="Preview"
                              className="w-32 h-32 object-cover rounded-lg mx-auto mb-4"
                            />
                            <p className="text-sm text-slate-400">Click to change image</p>
                          </div>
                        ) : (
                          <div className="text-center">
                            <FaUpload className="mx-auto h-12 w-12 text-brand-500 mb-4" />
                            <p className="text-lg font-medium text-slate-700 mb-2">Upload Medicine Image</p>
                            <p className="text-sm text-slate-500">PNG, JPG up to 5MB</p>
                          </div>
                        )}
                      </label>
                      <input
                        id="image-upload"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                    </div>
                  </div>
                </div>

                {/* Medicine Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Medicine Name *
                    </label>
                    <input
                      type="text"
                      name="medicineName"
                      value={formData.medicineName}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:outline-none"
                      placeholder="e.g., Aspirin"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Dosage *
                    </label>
                    <input
                      type="text"
                      name="dosage"
                      value={formData.dosage}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:outline-none"
                      placeholder="e.g., 500mg"
                      required
                    />
                  </div>
                </div>

                {/* Reminder Settings - Prominent */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-brand-300 flex items-center">
                    <FaClock className="mr-2" />
                    Reminder Settings
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Frequency
                      </label>
                      <select
                        name="frequency"
                        value={formData.frequency}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-brand-500 focus:outline-none"
                      >
                        <option value="daily">Daily</option>
                        <option value="twice-daily">Twice Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Reminder Time *
                      </label>
                      <input
                        type="time"
                        name="reminderTime"
                        value={formData.reminderTime}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-brand-500 focus:outline-none"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        Start Date *
                      </label>
                      <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-brand-500 focus:outline-none"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      End Date (Optional)
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleInputChange}
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:border-brand-500 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Notes (Optional)
                  </label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-slate-900 placeholder-slate-400 focus:border-brand-500 focus:outline-none resize-none"
                    placeholder="Any special instructions or notes..."
                  />
                </div>

                {/* Submit Button */}
                <div className="flex justify-end pt-6">
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-brand-600 px-8 py-3 font-semibold text-white hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-slate-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {loading ? (
                      <>
                        <Loader size="sm" />
                        Uploading...
                      </>
                    ) : (
                      <>
                        <FaUpload />
                        Upload & Set Reminder
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default UploadMedicine;