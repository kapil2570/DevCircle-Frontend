import React, { useState, useEffect } from "react";
import Connections from "./Connections";
import Requests from "./Requests";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../Utils/connectionsSlice";
import FetchAPI from "../Helpers/FetchAPI";
import { addConnectionRequets, removeConnectionRequest } from "../Utils/connectionRequestsSlice";
import ProfileModal from "./ProfileModal";
import { hideLoader, showLoader } from "../Utils/uiSlice";
import { useNavigate } from "react-router-dom";

const ConnectionsandRequests = () => {
  const [activeTab, setActiveTab] = useState("requests");
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState({});
  const [successMessage, setSuccessMessage] = useState(null);
  const [isErrorOccurred, setIsErrorOccurred] = useState(false);
  
  const connections = useSelector((store) => store.connections);
  const requests = useSelector((store) => store.connectionRequests);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const getConnectionsandRequests = async () => {
    dispatch(showLoader());
    try {
      const connectionsData = await FetchAPI("user/connections", {}, "GET");
      dispatch(addConnections(connectionsData.data));

      const requestsData = await FetchAPI("user/requests/received", {}, "GET");
      dispatch(addConnectionRequets(requestsData.data));
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
    dispatch(hideLoader());
  };

  useEffect(() => {
    if (!connections || !requests) getConnectionsandRequests();
  }, []);

  const handleReload = () => getConnectionsandRequests();

  const reviewRequest = async (request, action) => {
    setSuccessMessage(null);
    dispatch(showLoader());
    try {
      await FetchAPI(`request/review/${action}/${request?._id}`);
      dispatch(removeConnectionRequest(request._id));
      setSuccessMessage(`Successfully ${action}ed the request`);
      setTimeout(() => setSuccessMessage(null), 2000);
    } catch (err) {
      setIsErrorOccurred(true);
      setTimeout(() => setIsErrorOccurred(false), 1000);
    }
    dispatch(hideLoader());
  };

  const onMessage = async (targetUserId) => {
    try {
      const response = await FetchAPI(`chat/start/${targetUserId}`, {}, "POST");
      navigate(`/chat/${response.data?.chatId}`);
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
  };

  const openProfile = (user) => {
    setSelectedUser(user);
    setShowProfileModal(true);
  };

  const closeProfile = () => {
    setShowProfileModal(false);
    setSelectedUser({});
  };

  return (
    <div className="relative bg-slate-950 px-4 py-8 flex flex-col items-center">
      {showProfileModal && <ProfileModal user={selectedUser} onClose={closeProfile} />}
      
      <div className="w-full max-w-3xl z-10">
        {/* Header Toggle Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10 bg-slate-900/40 p-4 rounded-3xl border border-slate-800 backdrop-blur-xl shadow-2xl">
          <div className="flex p-1 bg-black rounded-2xl border border-slate-800">
            <button
              className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                activeTab === "requests" ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" : "text-slate-500 hover:text-slate-300"
              }`}
              onClick={() => setActiveTab("requests")}
            >
              Requests
            </button>
            <button
              className={`px-8 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-[0.2em] transition-all duration-300 cursor-pointer ${
                activeTab === "connections" ? "bg-blue-600 text-white shadow-lg shadow-blue-900/40" : "text-slate-500 hover:text-slate-300"
              }`}
              onClick={() => setActiveTab("connections")}
            >
              Connections
            </button>
          </div>

          <button
            onClick={handleReload}
            className="group text-[9px] font-bold text-slate-500 hover:text-blue-400 uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer"
          >
            <svg className="group-active:rotate-180 transition-transform duration-500" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
            Refresh
          </button>
        </div>

        {/* Tab Content */}
        <div className="transition-all duration-500">
          {activeTab === "requests" && (
            <Requests requests={requests} reviewRequest={reviewRequest} openProfile={openProfile} />
          )}
          {activeTab === "connections" && (
            <Connections connections={connections} onMessage={onMessage} openProfile={openProfile} />
          )}
        </div>
      </div>

      {/* Global Alerts */}
      {(isErrorOccurred || successMessage) && (
        <div className="toast toast-top toast-center z-[100] mt-4">
          <div className={`alert rounded-2xl border shadow-2xl px-6 py-4 ${
            isErrorOccurred ? "border-red-500/50 bg-red-950 text-red-200" : "border-green-500/50 bg-green-950 text-green-200"
          }`}>
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">
              {isErrorOccurred ? "Operation Aborted" : successMessage}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionsandRequests;