import React, { useState, useEffect } from "react";
import Connections from "./Connections";
import Requests from "./Requests";
import { useDispatch, useSelector } from "react-redux";
import { addConnections } from "../Utils/connectionsSlice";
import FetchAPI from "../Helpers/FetchAPI";
import { addConnectionRequets } from "../Utils/connectionRequestsSlice";
import Loader from "./Loader";

const ConnectionsandRequests = () => {
  const [activeTab, setActiveTab] = useState("requests");
  const [loader, setLoader] = useState(false);

  const connections = useSelector((store) => store.connections);
  const requests = useSelector((store) => store.connectionRequests);
  const dispatch = useDispatch();

  const getConnectionsandRequests = async () => {
    setLoader(true);
    try {
      const connections = await FetchAPI("user/connections", {}, "GET");
      dispatch(addConnections(connections.data));

      const requests = await FetchAPI("user/requests/received", {}, "GET");
      dispatch(addConnectionRequets(requests.data));
    } catch (err) {
      console.log(err);
    }
    setLoader(false);
  };

  useEffect(() => {
    if (!connections || !requests) getConnectionsandRequests();
  }, []);

  const handleReload = () => {
    getConnectionsandRequests();
  };

  const onMessage = () => {};

  const removeRequetFromFeed = (request) => {
    const updatedRequestsList = requests.filter(
      (item) => item._id !== request._id
    );
    dispatch(addConnectionRequets(updatedRequestsList));
  };

  const handleAccept = async (request) => {
    setLoader(true);
    try {
      const response = await FetchAPI(
        `request/review/accepted/${request?._id}`
      );
      removeRequetFromFeed(request);
    } catch (err) {
      console.log(err.message);
    }
    setLoader(false);
  };

  const handleReject = async (request) => {
    setLoader(true);
    try {
      const response = await FetchAPI(
        `request/review/rejected/${request?._id}`
      );
      removeRequetFromFeed(request);
    } catch (err) {
      console.log(err.message);
    }
    setLoader(false);
  };

  return (
    <div className="relative">
      {loader && <Loader />}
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
            onAccept={handleAccept}
            onReject={handleReject}
          />
        )}

        {activeTab === "connections" && (
          <Connections connections={connections} onMessage={onMessage} />
        )}
      </div>
    </div>
  );
};

export default ConnectionsandRequests;
