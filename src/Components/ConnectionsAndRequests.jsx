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
    <div className="relative flex-1 w-full h-full flex flex-col items-center px-4 py-6 md:py-10 font-sans selection:bg-indigo-500/30 overflow-hidden">
      
      {/* 🎨 LIGHT PREMIUM BACKGROUND */}
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/40 to-purple-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-tl from-blue-200/40 to-cyan-100/40 blur-[120px]" />
      </div>

      {showProfileModal && <ProfileModal user={selectedUser} onClose={closeProfile} />}
      
      {/* FIXED: Uses flex-1 and min-h-0 to allow internal scrolling of the lists */}
      <div className="w-full max-w-4xl z-10 relative flex flex-col flex-1 min-h-0">
        {/* Header Toggle Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-5 mb-8 bg-white/70 p-4 sm:p-5 rounded-[2rem] border border-slate-200/80 backdrop-blur-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] ring-1 ring-slate-900/5 shrink-0">
          
          {/* Segmented Control */}
          <div className="flex p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/60 shadow-inner w-full sm:w-auto">
            <button
              className={`flex-1 sm:flex-none px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === "requests" 
                ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/50" 
                : "text-slate-500 hover:text-slate-700"
              }`}
              onClick={() => setActiveTab("requests")}
            >
              Requests
            </button>
            <button
              className={`flex-1 sm:flex-none px-8 py-3 rounded-xl text-xs font-bold uppercase tracking-widest transition-all duration-300 cursor-pointer ${
                activeTab === "connections" 
                ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200/50" 
                : "text-slate-500 hover:text-slate-700"
              }`}
              onClick={() => setActiveTab("connections")}
            >
              Connections
            </button>
          </div>

          <button
            onClick={handleReload}
            className="group text-[10px] font-bold text-slate-400 hover:text-indigo-600 uppercase tracking-widest flex items-center gap-2 transition-all cursor-pointer bg-white/50 hover:bg-white px-4 py-2.5 rounded-xl border border-slate-200/50 shadow-sm w-full sm:w-auto justify-center"
          >
            <svg className="group-active:rotate-180 transition-transform duration-500" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>
            Refresh Data
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 min-h-0 flex flex-col transition-all duration-500">
          {activeTab === "requests" && (
            <Requests requests={requests} reviewRequest={reviewRequest} openProfile={openProfile} />
          )}
          {activeTab === "connections" && (
            <Connections connections={connections} onMessage={onMessage} openProfile={openProfile} />
          )}
        </div>
      </div>

      {/* FIXED TOAST VISIBILITY: explicitly set to top-24 to drop below the fixed Navbar */}
      {(isErrorOccurred || successMessage) && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none w-full max-w-sm px-4">
          <div className={`alert rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] px-6 py-4 flex items-center gap-3 ring-1 backdrop-blur-xl ${
            isErrorOccurred 
              ? "border-rose-200 bg-rose-50/95 text-rose-600 ring-rose-500/10" 
              : "border-emerald-200 bg-emerald-50/95 text-emerald-600 ring-emerald-500/10"
          }`}>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isErrorOccurred ? "bg-rose-400" : "bg-emerald-400"}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${isErrorOccurred ? "bg-rose-500" : "bg-emerald-500"}`}></span>
            </span>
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