import Body from "./Layouts/Body";
import { Route, Routes, useLocation } from "react-router-dom";
import Login from "./Components/Login";
import Profile from "./Components/Profile";
import Feed from "./Components/Feed";
import AuthLayout from "./Layouts/AuthLayout";
import { useDispatch, useSelector } from "react-redux";
import ConnectionsandRequets from "./Components/ConnectionsAndRequests";
import SignUp from "./Components/SignUp";
import PasswordUpdate from "./Components/PasswordUpdate";
import Loader from "./Components/Loader";
import { useEffect } from "react";
import { hideLoader, showLoader } from "./Utils/uiSlice";
import Chat from "./Components/Chat";
import AssessmentPrompt from "./Components/AssessmentPrompt";
import Assessment from "./Components/Assessment";
import Report from "./Components/Report";
import Dashboard from "./Components/Dashboard";

function App() {
  const loader = useSelector((store) => store.ui.loader);
  const location = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(showLoader());

    const timer = setTimeout(() => {
      dispatch(hideLoader());
    }, 400);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="relative">
      {loader && <Loader />}
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
        </Route>
      </Routes>
      <Routes>
        <Route element={<Body />}>
          <Route path="/" element={<Feed />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/connections" element={<ConnectionsandRequets />} />
          <Route path="/passwordUpdate" element={<PasswordUpdate />} />
          <Route path="/chat/:chatId" element={<Chat />} />
          <Route path="/assessment" element={<AssessmentPrompt />} />
          <Route path="/assessment/:assessmentId" element={<Assessment />} />
          <Route path="/assessment/report/:assessmentId" element={<Report />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
