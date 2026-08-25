import { NavLink, useNavigate } from 'react-router-dom';

function AppLayout({ children }) {
  const navigate = useNavigate();

  const navItemClass = ({ isActive }) =>
    `flex items-center gap-sm px-sm py-2 rounded-lg font-medium transition-all ${
      isActive
        ? 'text-primary font-bold bg-secondary-container'
        : 'text-on-surface-variant hover:bg-gray-100'
    }`;

  return (
    <div className="bg-background text-on-surface h-screen flex overflow-hidden">
      <nav className="h-screen w-64 hidden md:flex flex-col bg-surface-container-low py-md px-sm space-y-base flex-shrink-0 border-r border-outline-variant">
        <div className="px-sm mb-lg">
          <span className="text-2xl font-bold text-primary">LectureScribe</span>
        </div>

        <button
          className="w-full py-2 mb-md bg-primary text-white rounded-lg font-medium flex items-center justify-center gap-2 shadow-sm hover:opacity-90 transition-all"
          onClick={() => navigate('/upload')}
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          New Recording
        </button>

        <div className="flex-1 space-y-2">
          <NavLink to="/upload" className={navItemClass}>
            <span className="material-symbols-outlined">cloud_upload</span>
            <span>Upload</span>
          </NavLink>
          <a className="flex items-center gap-sm px-sm py-2 text-on-surface-variant hover:bg-gray-100 rounded-lg transition-all cursor-not-allowed opacity-50" title="Coming soon">
            <span className="material-symbols-outlined">library_books</span>
            <span>My Library</span>
          </a>
          <a className="flex items-center gap-sm px-sm py-2 text-on-surface-variant hover:bg-gray-100 rounded-lg transition-all cursor-not-allowed opacity-50" title="Coming soon">
            <span className="material-symbols-outlined">settings</span>
            <span>Settings</span>
          </a>
        </div>
      </nav>

      <main className="flex-1 overflow-y-auto flex flex-col bg-white">
        {children}
      </main>
    </div>
  );
}

export default AppLayout;