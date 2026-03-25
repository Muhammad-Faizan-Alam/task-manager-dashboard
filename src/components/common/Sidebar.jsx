// 'use client';

// import { useAuth } from '@/context/AuthContext';
// import Link from 'next/link';
// import { usePathname } from 'next/navigation';

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const pathname = usePathname();

//   const navigation = [
//     {
//       name: 'Dashboard',
//       href: '/dashboard',
//       icon: (
//         <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//           <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
//           <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
//         </svg>
//       ),
//     },
//     {
//       name: 'Vital Task',
//       href: '/tasks/vital',
//       icon: (
//         <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//           <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
//         </svg>
//       ),
//     },
//     {
//       name: 'My Task',
//       href: '/tasks',
//       icon: (
//         <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//           <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
//         </svg>
//       ),
//     },
//     {
//       name: 'Task Categories',
//       href: '/tasks/categories',
//       icon: (
//         <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//           <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
//           <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
//           <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
//         </svg>
//       ),
//     },
//     {
//       name: 'Settings',
//       href: '/settings',
//       icon: (
//         <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//           <circle cx="12" cy="12" r="3"/>
//           <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
//         </svg>
//       ),
//     },
//     {
//       name: 'Help',
//       href: '/help',
//       icon: (
//         <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//           <circle cx="12" cy="12" r="10"/>
//           <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/>
//         </svg>
//       ),
//     },
//   ];

//   if (!user) return null;

//   return (
//     <>
//       <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800&display=swap');

//         .sidebar {
//           font-family: 'Nunito', sans-serif;
//           width: 200px;
//           min-height: 100vh;
//           background: #F26B6B;
//           display: flex;
//           flex-direction: column;
//           position: fixed;
//           left: 0;
//           top: 0;
//           bottom: 0;
//           z-index: 50;
//         }

//         .sidebar-profile {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           padding: 24px 16px 20px;
//           gap: 6px;
//         }

//         .sidebar-avatar {
//           width: 58px;
//           height: 58px;
//           border-radius: 50%;
//           background: rgba(255,255,255,0.25);
//           border: 3px solid rgba(255,255,255,0.55);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           font-size: 21px;
//           font-weight: 800;
//           color: white;
//         }

//         .sidebar-name {
//           font-size: 13.5px;
//           font-weight: 700;
//           color: white;
//           text-align: center;
//         }

//         .sidebar-email {
//           font-size: 10.5px;
//           color: rgba(255,255,255,0.72);
//           text-align: center;
//         }

//         .sidebar-nav {
//           flex: 1;
//           padding: 6px 10px;
//           display: flex;
//           flex-direction: column;
//           gap: 2px;
//         }

//         .sidebar-link {
//           display: flex;
//           align-items: center;
//           gap: 11px;
//           padding: 9px 13px;
//           border-radius: 9px;
//           text-decoration: none;
//           color: rgba(255,255,255,0.88);
//           font-size: 13px;
//           font-weight: 600;
//           transition: background 0.18s ease;
//         }

//         .sidebar-link:hover {
//           background: rgba(255,255,255,0.14);
//         }

//         .sidebar-link.active {
//           background: white;
//           color: #F26B6B;
//         }

//         .sidebar-link.active svg {
//           stroke: #F26B6B;
//         }

//         .sidebar-logout-wrap {
//           padding: 10px 10px 20px;
//         }

//         .sidebar-logout {
//           display: flex;
//           align-items: center;
//           gap: 11px;
//           padding: 9px 13px;
//           border-radius: 9px;
//           color: rgba(255,255,255,0.88);
//           font-size: 13px;
//           font-weight: 600;
//           cursor: pointer;
//           background: none;
//           border: none;
//           width: 100%;
//           font-family: 'Nunito', sans-serif;
//           transition: background 0.18s ease;
//         }

//         .sidebar-logout:hover {
//           background: rgba(255,255,255,0.14);
//         }
//       `}</style>

//       <nav className="sidebar">
//         <div className="sidebar-profile">
//           <div className="sidebar-avatar">
//             {user.firstName?.[0]?.toUpperCase() ?? 'U'}
//           </div>
//           <div className="sidebar-name">{user.firstName} {user.lastName}</div>
//           <div className="sidebar-email">{user.email}</div>
//         </div>

//         <div className="sidebar-nav">
//           {navigation.map((item) => (
//             <Link
//               key={item.name}
//               href={item.href}
//               className={`sidebar-link ${pathname === item.href ? 'active' : ''}`}
//             >
//               {item.icon}
//               {item.name}
//             </Link>
//           ))}
//         </div>

//         <div className="sidebar-logout-wrap">
//           <button onClick={logout} className="sidebar-logout">
//             <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
//               <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
//             </svg>
//             Logout
//           </button>
//         </div>
//       </nav>
//     </>
//   );
// }


import { useAuth } from '@/context/AuthContext';
import { LayoutDashboard, AlertCircle, CheckSquare, List, Settings, HelpCircle, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { icon: <AlertCircle size={20} />, label: 'Vital Task' },
    { icon: <CheckSquare size={20} />, label: 'My Task', active: true },
    { icon: <List size={20} />, label: 'Task Categories' },
    { icon: <Settings size={20} />, label: 'Settings' },
    { icon: <HelpCircle size={20} />, label: 'Help' },
  ];

  return (
    <div className="w-[20%] bg-[#FF6767] h-[85vh] rounded-r-2xl flex flex-col text-white p-6 relative">
      <div className="flex flex-col items-center mb-10">
        <div className="w-20 h-20 rounded-full border-4 border-white/20 overflow-hidden mb-3 relative -top-15 bg-black/10">
          <img src="/profile-pic.png" alt="User" className="w-full h-full object-cover" />
        </div>
        <h3 className="font-semibold text-lg leading-tight">{user.firstName} {user.lastName}</h3>
        <p className="text-xs opacity-80">{user.email}</p>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <div
            key={item.label}
            className={`flex items-center space-x-4 p-3 rounded-xl cursor-pointer transition-all ${
              item.active ? 'bg-white text-[#FF6767] shadow-lg' : 'hover:bg-white/10'
            }`}
          >
            {item.icon}
            <span className="font-medium text-sm">{item.label}</span>
          </div>
        ))}
      </nav>

      <div className="flex items-center space-x-4 p-3 cursor-pointer hover:bg-white/10 rounded-xl mt-auto" onClick={logout}>
        <LogOut size={20} />
        <span className="font-medium text-sm">Logout</span>
      </div>
    </div>
  );
};

export default Sidebar;
