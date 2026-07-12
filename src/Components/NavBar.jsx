import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import FetchAPI from "../Helpers/FetchAPI";
import { removeUser } from "../Utils/userSlice";
import { removeFeed } from "../Utils/feedSlice";
import { removeConnections } from "../Utils/connectionsSlice";
import { clearConnectionRequests } from "../Utils/connectionRequestsSlice";
import { setOnlineUsers } from "../Utils/onlineUsersSlice";
import { disconnectSocket } from "../Utils/socket";

const NavBar = () => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await FetchAPI("logout", {}, "POST");
      dispatch(removeUser());
      dispatch(removeFeed());
      dispatch(removeConnections());
      dispatch(clearConnectionRequests());
      dispatch(setOnlineUsers([]));
      disconnectSocket();
      navigate("/login");
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
  };

  const closeSidebar = () => {
    const checkbox = document.getElementById("sidebar-drawer");
    if (checkbox) checkbox.checked = false;
  };

  return (
    <nav className="navbar sticky top-0 z-[100] border-b border-slate-200/80 bg-white/90 px-4 sm:px-8 backdrop-blur-2xl shadow-[0_8px_30px_-4px_rgba(15,23,42,0.08)] font-sans selection:bg-indigo-500/30 transition-all">
      {user && <input type="checkbox" id="sidebar-drawer" className="peer hidden" />}
      
      <div className="flex-1 flex items-center">
        {user && (
          <label htmlFor="sidebar-drawer" className="btn btn-ghost btn-circle cursor-pointer mr-2 sm:mr-4 hover:bg-slate-100">
            <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </label>
        )}
        <Link to="/" className="group flex items-center gap-3.5 transition-opacity hover:opacity-90 cursor-pointer">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-md ring-1 ring-black/5 overflow-hidden shrink-0">
            <svg className="absolute w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path></svg>
            <img
              className="relative h-full w-full object-cover z-10"
              src="/images/DevCircle_Logo.png"
              alt="Logo"
              onError={(e) => e.target.style.display = 'none'} 
            />
          </div>

          <div className="flex flex-col leading-none">
            <h1 className="text-xl font-black tracking-tight text-slate-900">
              Dev<span className="text-indigo-600">Circle</span>
              <span className="text-indigo-500 inline-block ml-0.5 group-hover:animate-pulse">.</span>
            </h1>
            <p className="mt-1 text-[8.5px] font-bold uppercase tracking-[0.25em] text-slate-400">
              Workspace
            </p>
          </div>
        </Link>
      </div>

      {user && (
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col text-right mr-2">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Active Session</p>
            <p className="text-sm font-black text-slate-800 tracking-tight">{user.firstName}</p>
          </div>

          <div className="w-10 h-10 rounded-full bg-slate-100 p-0.5 border border-slate-200/80 shadow-sm shrink-0">
            <img 
              alt="User profile" 
              className="rounded-full object-cover h-full w-full"
              src={user?.photoUrl || "https://ui-avatars.com/api/?name=" + user.firstName + "&background=6366f1&color=fff"} 
            />
          </div>
        </div>
      )}

      {user && (
        <>
          <label htmlFor="sidebar-drawer" className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-[150] hidden peer-checked:block transition-opacity cursor-pointer"></label>

          <div className="fixed top-0 left-0 h-[100dvh] w-72 sm:w-80 bg-white/95 backdrop-blur-3xl shadow-[0_0_80px_rgba(0,0,0,0.15)] z-[200] -translate-x-full peer-checked:translate-x-0 transition-transform duration-300 ease-in-out border-r border-slate-200/80 flex flex-col">
            <div className="p-6 flex flex-col h-full overflow-y-auto custom-scrollbar">
              
              <div className="flex justify-end mb-4">
                <label htmlFor="sidebar-drawer" className="btn btn-sm btn-circle btn-ghost text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </label>
              </div>

              <div className="flex flex-col items-center justify-center p-2 mb-6 border-b border-slate-200 pb-8">
                <div className="w-24 h-24 rounded-full bg-indigo-50 p-1 mb-4 shadow-sm border border-indigo-100/50">
                  <img 
                    alt="User profile" 
                    className="rounded-full object-cover h-full w-full"
                    src={user?.photoUrl || "https://ui-avatars.com/api/?name=" + user.firstName + "&background=6366f1&color=fff"} 
                  />
                </div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 mb-1">Signed in as</p>
                <p className="text-xl font-black text-slate-800 text-center leading-tight truncate w-full px-2">{user.firstName} {user.lastName}</p>
              </div>

              <ul className="flex flex-col gap-2">
                <li>
                  <Link onClick={closeSidebar} to="/dashboard" className="flex items-center gap-3.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link onClick={closeSidebar} to="/" className="flex items-center gap-3.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                    Developer Feed
                  </Link>
                </li>
                <li>
                  <Link onClick={closeSidebar} to="/profile" className="flex items-center gap-3.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    My Profile
                  </Link>
                </li>
                <li>
                  <Link onClick={closeSidebar} to="/connections" className="flex items-center gap-3.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                    Network & Chat
                  </Link>
                </li>
                <li>
                  <Link onClick={closeSidebar} to="/assessment" className="flex items-center gap-3.5 py-3.5 px-4 rounded-xl text-sm font-semibold text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors">
                    <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                    Assessment
                  </Link>
                </li>
                
                <div className="my-4 h-px bg-slate-100"></div>
                
                <li>
                  <button 
                    onClick={() => {
                      closeSidebar();
                      handleLogout();
                    }} 
                    className="flex items-center gap-3.5 py-3.5 px-4 w-full rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors"
                  >
                    <svg className="w-5 h-5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                    Sign Out
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </nav>
  );
};

export default NavBar;