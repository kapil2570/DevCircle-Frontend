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
      const connections = await FetchAPI("user/connections", {}, "GET");
      dispatch(addConnections(connections.data));

      const requests = await FetchAPI("user/requests/received", {}, "GET");
      dispatch(addConnectionRequets(requests.data));
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
    dispatch(hideLoader());
  };

  useEffect(() => {
    if (!connections || !requests) getConnectionsandRequests();
  }, []);

  const handleReload = () => {
    getConnectionsandRequests();
  };


  const reviewRequest = async (request, action) => {
    setSuccessMessage(null);
    dispatch(showLoader());
    try {
      const response = await FetchAPI(
        `request/review/${action}/${request?._id}`
      );
      dispatch(removeConnectionRequest(request._id));
      setSuccessMessage("Successfully " + action + " the request");
      setTimeout(() => {
        setSuccessMessage(null);
      }, 2000);
    } catch (err) {
      console.log(err.message || "Something went wrong");
      setIsErrorOccurred(true);
      setTimeout(() => {
        setIsErrorOccurred(false);
      }, 1000);
    }
    dispatch(hideLoader());
  };

  const onMessage = async (targetUserId) => {
    try {
      const response = await FetchAPI(`chat/start/${targetUserId}`, {}, "POST");
      navigate(`/chat/${response.data?.chatId}`)
    } catch (err) {
      console.log(err.message || "Something went wrong");
    }
  }

  const openProfile = (user) => {
    setSelectedUser(user)
    setShowProfileModal(true);
  }

  const closeProfile = () => {
    setShowProfileModal(false);
    setSelectedUser({});
  }

  return (
    <div className="relative">
      {showProfileModal && <ProfileModal user={selectedUser} onClose={closeProfile} />}
      <div className="border-4 shadow-md border-base-300">
        <div className="flex items-center justify-between bg-base-200 px-6 py-2 shadow-sm">
          {/* Tabs */}
          <div className="tabs tabs-lifted tabs-lg">
            <button
              className={`tab ${activeTab === "requests" ? "tab-active" : ""}`}
              onClick={() => setActiveTab("requests")}
            >
              Requests
            </button>

            <button
              className={`tab ${
                activeTab === "connections" ? "tab-active" : ""
              }`}
              onClick={() => setActiveTab("connections")}
            >
              Connections
            </button>
          </div>

          {/* Reload Button */}
          <button
            onClick={handleReload}
            className="btn btn-outline btn-sm flex items-center gap-2"
          >
            🔄 Reload
          </button>
        </div>
      </div>

      <div className="mt-6">
        {activeTab === "requests" && (
          <Requests
            requests={requests}
            reviewRequest={reviewRequest}
            openProfile={openProfile}
          />
        )}

        {activeTab === "connections" && (
          <Connections connections={connections} onMessage={onMessage} openProfile={openProfile} />
        )}
      </div>
      {isErrorOccurred && (
        <div className="toast toast-top toast-center mb-12 font-bold">
          <div className="alert alert-error">
            <span>Failed to complete the action...</span>
          </div>
        </div>
      )}
      {successMessage && (
        <div className="toast toast-top toast-center mb-12 font-bold">
          <div className="alert alert-success">
            <span>{successMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConnectionsandRequests;
