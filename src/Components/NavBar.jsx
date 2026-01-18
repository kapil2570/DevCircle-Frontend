import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom';
import FetchAPI from '../Helpers/FetchAPI';
import { removeUser } from '../Utils/userSlice';
import { removeFeed } from '../Utils/feedSlice';
import { removeConnections } from '../Utils/connectionsSlice';
import { clearConnectionRequests } from '../Utils/connectionRequestsSlice';
import { setOnlineUsers } from '../Utils/onlineUsersSlice';
import { disconnectSocket, getSocket } from '../Utils/socket';

const NavBar = () => {

  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await FetchAPI("logout", {}, "POST");
      dispatch(removeUser());
      dispatch(removeFeed());
      dispatch(removeConnections());
      dispatch(clearConnectionRequests());
      dispatch(setOnlineUsers([]));
      disconnectSocket();
      navigate("/login");
    } catch(err) {
      console.log(err.message || "Something went wrong");
    }
  }
  
  return (
    <div className="navbar bg-base-300 shadow-sm">
        <div className="flex-1">
          <Link to="/" className="btn btn-ghost text-xl">🧑‍💻 DevCircle</Link>
        </div>
        <div className="flex items-center">
          <p>Welcome, {user?.firstName}</p>
          <div className="dropdown dropdown-end mx-5">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="User photo"
                  src={user?.photoUrl}
                />
              </div>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-md dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <Link to="/profile" className="justify-between">
                  Profile
                  {/* <span className="badge">New</span> */}
                </Link>
              </li>
              <li>
                <Link to="/connections">Connections</Link>
              </li>
              <li>
                <a onClick={handleLogout} >Logout</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
  )
}

export default NavBar