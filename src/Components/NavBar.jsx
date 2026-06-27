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

  return (
    <nav className="navbar sticky top-0 z-[100] border-b border-slate-200/80 bg-white/90 px-4 sm:px-8 backdrop-blur-2xl shadow-[0_8px_30px_-4px_rgba(15,23,42,0.08)] font-sans selection:bg-indigo-500/30 transition-all">
      <div className="flex-1">
        <Link to="/" className="group flex items-center gap-3.5 transition-opacity hover:opacity-90 cursor-pointer">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-md ring-1 ring-black/5 overflow-hidden shrink-0">
            <span className="absolute font-bold text-lg">⚡</span>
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

          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost rounded-full flex items-center gap-1.5 pl-1 pr-3 border border-slate-200/80 hover:border-indigo-500/30 hover:bg-indigo-50/50 transition-all ring-2 ring-transparent focus:ring-indigo-500/20 shadow-sm h-auto py-1"
            >
              <div className="w-10 h-10 rounded-full bg-slate-100 p-0.5">
                <img 
                  alt="User profile" 
                  className="rounded-full object-cover h-full w-full"
                  src={user?.photoUrl || "https://ui-avatars.com/api/?name=" + user.firstName + "&background=6366f1&color=fff"} 
                />
              </div>
              <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </div>
            
            <ul
              tabIndex={0}
              className="menu dropdown-content mt-4 w-56 rounded-2xl border border-slate-200/80 bg-white/95 p-2 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.15)] ring-1 ring-slate-900/5 backdrop-blur-xl z-[100]"
            >
              <div className="px-3 py-2 mb-1 sm:hidden border-b border-slate-100">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Signed in as</p>
                <p className="text-sm font-black text-slate-800 truncate">{user.firstName} {user.lastName}</p>
              </div>

              <li>
                <Link to="/dashboard" className="py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                  <svg className="w-4 h-4 mr-1.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
                  Dashboard
                </Link>
              </li>
              <li>
                <Link to="/" className="py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                  <svg className="w-4 h-4 mr-1.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                  Developer Feed
                </Link>
              </li>
              <li>
                <Link to="/profile" className="py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                  <svg className="w-4 h-4 mr-1.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  My Profile
                </Link>
              </li>
              <li>
                <Link to="/connections" className="py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                  <svg className="w-4 h-4 mr-1.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
                  Network & Chat
                </Link>
              </li>
              <li>
                <Link to="/assessment" className="py-2.5 px-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-indigo-600 transition-colors">
                  <svg className="w-4 h-4 mr-1.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                  Assessment
                </Link>
              </li>
              
              <div className="my-1.5 mx-2 h-px bg-slate-100"></div>
              
              <li>
                <button 
                  onClick={handleLogout} 
                  className="py-2.5 px-3 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700 transition-colors"
                >
                  <svg className="w-4 h-4 mr-1.5 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  Sign Out
                </button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;