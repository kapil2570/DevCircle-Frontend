import React, { useEffect, useState } from "react";
import NavBar from "../Components/NavBar";
import { Outlet, useNavigate } from "react-router-dom";
import Footer from "../Components/Footer";
import FetchAPI from "../Helpers/FetchAPI";
import { addUser } from "../Utils/userSlice";
import { useDispatch, useSelector } from "react-redux";

const Body = () => {

  
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userData = useSelector((store) => store.user);

  useEffect(() => {
    if(!userData) {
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

  return (
    <div className="relative">
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default Body;
