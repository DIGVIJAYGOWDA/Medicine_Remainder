import { Link, useLocation } from 'react-router-dom';
import { FaBookMedical, FaHistory, FaHome, FaPlusCircle, FaUpload, FaUserCircle } from 'react-icons/fa';

const navItems = [
  { label: 'Dashboard', path: '/', icon: FaHome },
  { label: 'Add Medicine', path: '/add', icon: FaPlusCircle },
  { label: 'Upload Medicine', path: '/upload', icon: FaUpload },
  { label: 'History', path: '/history', icon: FaHistory },
  { label: 'Profile', path: '/profile', icon: FaUserCircle },
];

const Sidebar = () => {
  const location = useLocation();

  return (
    <aside className="hidden w-72 shrink-0 flex-col gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200 xl:flex">
      <div className="space-y-3">
        <div className="flex items-center gap-3 text-brand-600">
          <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-brand-500 text-2xl text-white shadow-lg shadow-brand-200/80">
            <FaBookMedical />
          </div>
          <div>
            <h1 className="text-2xl font-semibold">AarogyaSmriti</h1>
            <p className="text-sm text-slate-400">Medicine reminder hub</p>
          </div>
        </div>
      </div>

      <nav className="space-y-2 pt-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                isActive ? 'bg-brand-100 text-brand-900 shadow-sm' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="text-lg" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
