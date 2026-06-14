import React, { useEffect, useState } from "react";
import NavBar from "../Components/NavBar";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";
import FetchAPI from "../Helpers/FetchAPI";
import { addUser } from "../Utils/userSlice";
import { useDispatch, useSelector } from "react-redux";
import { createSocketConnection } from "../Utils/socket";
import { setOnlineUsers, userOffline, userOnline } from "../Utils/onlineUsersSlice"; 
import Loader from "../Components/Loader";

const Body = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const onlineUsers = useSelector((store) => store.onlineUsers);

  useEffect(() => {
    if(!user) return;
    
    const socket = createSocketConnection(user?._id);
    
    const fetchOnlineUsers = async () => {
      try {
        const response = await FetchAPI("chat/onlineUsers", {}, "GET");
        dispatch(setOnlineUsers(response.data));
      } catch(err) {
        console.log(err.message || "Something went wrong");
      }
    }
    
    fetchOnlineUsers();
    
    socket.on("userOnline", ({userId}) => {
      dispatch(userOnline(userId));
    });
    
    socket.on("userOffline", ({userId}) => {
      dispatch(userOffline(userId));
    });
    
    return () => {
      socket.off("userOnline");
      socket.off("userOffline");
    }

  }, [user])

  useEffect(() => {
    if(!user) {
      fetchUser();
    }
  }, []);

  const fetchUser = async () => {
    try {
      const response = await FetchAPI("profile/view", {}, "GET");
      dispatch(addUser(response));
    } catch (err) {
      console.log(err.message || "Something went wrong");
      navigate("/login");
    }
  };

  if(!user) {
    return <Loader />
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-[#f8fafc] font-sans text-slate-900 selection:bg-indigo-500/30 overflow-hidden">
      
      <div className="shrink-0 z-50">
        <NavBar />
      </div>
      
      {/* FIXED: Added `min-h-0` and `overflow-hidden`. 
          This strictly forces the main content area to respect the 100dvh 
          boundaries and stops the double-scroll bug permanently. */}
      <main className="flex-1 relative z-0 flex flex-col min-h-0 overflow-hidden">
        <Outlet /> 
      </main>
      
      <div className="shrink-0 z-40">
        <Footer />
      </div>
      
    </div>
  );
};

export default Body;