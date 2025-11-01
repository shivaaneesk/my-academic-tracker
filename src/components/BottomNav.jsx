import { NavLink } from 'react-router-dom';
import { HiOutlineHome, HiOutlineChartBar, HiOutlineCalendar, HiOutlineUserCircle } from 'react-icons/hi2';

export default function BottomNav() {
  // This is a helper string for Tailwind to apply styles to all links
  const navLinkClass = "flex flex-col items-center justify-center flex-1 p-2 text-gray-500";
  const activeLinkClass = "text-blue-600"; // Style for the active link

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 flex shadow-inner bottom-nav">
      <NavLink
        to="/"
        className={({ isActive }) => `${navLinkClass} ${isActive ? activeLinkClass : ''} bottom-nav-link`}
      >
        <HiOutlineHome size={24} />
        <span className="text-xs">Home</span>
      </NavLink>

      <NavLink
        to="/stats"
        className={({ isActive }) => `${navLinkClass} ${isActive ? activeLinkClass : ''} bottom-nav-link`}
      >
        <HiOutlineChartBar size={24} />
        <span className="text-xs">Stats</span>
      </NavLink>

      <NavLink
        to="/goals"
        className={({ isActive }) => `${navLinkClass} ${isActive ? activeLinkClass : ''} bottom-nav-link`}
      >
        <HiOutlineCalendar size={24} />
        <span className="text-xs">Goals</span>
      </NavLink>

      <NavLink
        to="/profile"
        className={({ isActive }) => `${navLinkClass} ${isActive ? activeLinkClass : ''} bottom-nav-link`}
      >
        <HiOutlineUserCircle size={24} />
        <span className="text-xs">Profile</span>
      </NavLink>
    </nav>
  );
}