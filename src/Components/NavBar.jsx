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
    <nav className="navbar sticky top-0 z-50 border-b border-slate-800 bg-slate-950/80 px-6 backdrop-blur-md">
      <div className="flex-1">
        <Link to="/" className="group flex items-center gap-3 transition-opacity hover:opacity-90">
          {/* Logo Icon */}
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-linear-to-r from-blue-600 to-amber-500 opacity-20 blur group-hover:opacity-40 transition"></div>
            <img
              className="relative h-10 w-10 rounded-full border border-slate-700 object-cover shadow-2xl"
              src="/images/DevCircle Logo.png"
              alt="Logo"
            />
          </div>

          {/* Brand Text */}
          <div className="flex flex-col leading-none">
            <h1 className="font-sans text-xl font-black tracking-tighter">
              <span className="bg-linear-to-r from-blue-400 via-slate-100 to-amber-500 bg-clip-text text-transparent">
                DevCircle
              </span>
            </h1>
            <p className="mt-0.5 text-[8px] font-bold uppercase tracking-[0.25em] text-slate-500">
              Professional
            </p>
          </div>
        </Link>
      </div>

      {/* User Actions */}
      {user && (
        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-right">
            <p className="text-xs font-medium text-slate-400">Welcome back,</p>
            <p className="text-sm font-bold text-slate-100">{user.firstName}</p>
          </div>

          <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar border border-slate-800 hover:border-blue-500/50"
            >
              <div className="w-10 rounded-full">
                <img alt="User profile" src={user?.photoUrl || "https://ui-avatars.com/api/?name=" + user.firstName} />
              </div>
            </div>
            
            <ul
              tabIndex={0}
              className="menu dropdown-content mt-3 w-52 rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-2xl backdrop-blur-xl"
            >
              <li>
                <Link to="/" className="py-3 hover:bg-slate-800">Feed</Link>
              </li>
              <li>
                <Link to="/profile" className="py-3 hover:bg-slate-800">Profile</Link>
              </li>
              <li>
                <Link to="/connections" className="py-3 hover:bg-slate-800">Connections</Link>
              </li>
              <div className="my-1 h-px bg-slate-800"></div>
              <li>
                <button onClick={handleLogout} className="py-3 text-red-400 hover:bg-red-950/30">
                  Logout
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