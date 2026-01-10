import Body from "./Layouts/Body";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from "./Components/Login";
import Profile from "./Components/Profile";
import Feed from "./Components/Feed";
import AuthLayout from "./Layouts/AuthLayout";
import { Provider } from "react-redux";
import appStore from './Utils/appStore';
import ConnectionsandRequets from "./Components/ConnectionsAndRequests";
import SignUp from "./Components/SignUp";
import PasswordUpdate from "./Components/PasswordUpdate";

function App() {

  return (
    <>
      <Provider store={ appStore }>
        <BrowserRouter basename="/">
          <Routes>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<SignUp />} />
            </Route>
          </Routes>
          <Routes>
            <Route element={<Body />}>
              <Route path="/" element={ <Feed /> }/>
              <Route path="/profile" element={<Profile />} />
              <Route path="/connections" element={<ConnectionsandRequets />} />
              <Route path="/passwordUpdate" element={<PasswordUpdate />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </>
  );
}

export default App;
