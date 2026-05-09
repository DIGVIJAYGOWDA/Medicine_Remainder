import { Link } from 'react-router-dom';

const MedicineCard = ({ medicine, onToggleStatus }) => {
  const overdue = new Date(medicine.endDate) < new Date() && medicine.takenStatus === 'pending';

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/80">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{medicine.medicineName}</h3>
          <p className="mt-1 text-sm text-slate-500">{medicine.dosage} • {medicine.frequency}</p>
        </div>
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${overdue ? 'bg-rose-500 text-white' : 'bg-emerald-500 text-slate-950'}`}>
          {overdue ? 'Overdue' : medicine.takenStatus}
        </span>
      </div>
      <div className="mt-4 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
        <div>
          <p className="font-semibold text-slate-900">Reminder</p>
          <p>{medicine.reminderTime}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900">Schedule</p>
          <p>{new Date(medicine.startDate).toLocaleDateString()} — {new Date(medicine.endDate).toLocaleDateString()}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          onClick={() => onToggleStatus(medicine._id, medicine.takenStatus === 'taken' ? 'missed' : 'taken')}
          className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400"
        >
          Mark {medicine.takenStatus === 'taken' ? 'Missed' : 'Taken'}
        </button>
        <Link
          to={`/edit/${medicine._id}`}
          className="text-sm font-semibold text-brand-600 hover:text-brand-700"
        >
          Edit medicine →
        </Link>
      </div>
    </div>
  );
};

export default MedicineCard;
