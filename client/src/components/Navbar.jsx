import { FaBell } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ title }) => {
  const { user, logout } = useAuth();

  return (
    <header className="flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200 md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm uppercase tracking-[0.24em] text-brand-600">Welcome back</p>
        <h2 className="mt-2 text-2xl font-semibold text-slate-900">{title}</h2>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-slate-900 shadow-inner">
          <FaBell className="text-brand-300" />
          <span>{user?.name}</span>
        </div>
        <button
          onClick={logout}
          className="rounded-2xl bg-brand-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-slate-100"
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;
