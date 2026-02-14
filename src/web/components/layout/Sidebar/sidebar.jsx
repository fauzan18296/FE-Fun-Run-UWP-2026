import Icon from 'feather-icons-react';
import { Link } from 'react-router'

const Sidebar = ({ currentUser, onLogout }) => {
  const navItems = [
    { icon: 'arrow-left', label: 'Beranda', href: '/' },
    { icon: 'activity', label: 'Dashboard', href: '/admin/dasboard', active: true },
    { icon: 'users', label: 'Peserta', href: '/' },
    { icon: 'credit-card', label: 'Pembayaran', href: '/' },
    { icon: 'shopping-bag', label: 'Kaos & Merchandise', href: '/' },
    { icon: 'bar-chart-2', label: 'Laporan', href: '/' },
    { icon: 'settings', label: 'Pengaturan', href: '/' },
  ];

  return (
    <aside className="w-64 bg-primary text-white fixed h-full overflow-y-auto transition-all duration-300 z-50 shadow-lg bg-gray-800">
      <div className="p-6 border-b border-white/10 text-center bg-black/10">
        <h2 className="text-2xl font-extrabold text-white mb-1">
          FunRun<span className="text-accent text-red-500">10K</span> Admin
        </h2>
        <p className="text-sm text-white/70">Dashboard Management</p>
      </div>

      <ul className="py-5">
        {navItems.map((item, index) => (
          <li key={index} className="my-1">
            <Link
              to={`${item.href}`}
              className={`flex items-center px-6 py-3.5 text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300 border-l-4 ${
                item.active ? 'border-red-500 bg-white/10 text-white' : 'border-transparent'
              }`}
            >
              <Icon icon={item.icon} size={18} className="mr-4" />
              <span className="text-sm">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="absolute bottom-0 w-full p-5 border-t border-white/10 bg-black/10">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center mr-3 bg-blue-400">
            <Icon icon="user" size={18} />
          </div>
          <div className="flex-1">
            <h4 className="text-sm font-bold">{currentUser || 'Admin'}</h4>
            <p className="text-xs text-white/60">Super Administrator</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full mt-2.5 py-2 bg-accent/20 text-white border border-accent/30 border-red-400/30 rounded hover:bg-accent/30 transition-all duration-300 text-sm flex items-center justify-center gap-2 bg-red-400/20 cursor-pointer "
        >
          <Icon icon="log-out" size={16} />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;