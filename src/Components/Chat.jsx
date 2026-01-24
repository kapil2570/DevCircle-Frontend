import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { createSocketConnection, getSocket } from "../Utils/socket";
import FetchAPI from "../Helpers/FetchAPI";
import { showLoader, hideLoader } from "../Utils/uiSlice";

const Chat = () => {
  const [chatData, setChatData] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [otherUserData, setOtherUserData] = useState({});
  const params = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);
  const onlineUsers = useSelector((store) => store.onlineUsers);
  const user = useSelector((store) => store.user);
  const userId = user?._id;
  const chatId = params?.chatId;

  const socket = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    socket.current = getSocket();
    if (!user || !chatId || !socket.current) return;

    // fetchChatData();

    socket.current.emit("joinChat", { chatId });

    socket.current.on("messageReceived", (message) => {
      setChatData((prev) => [...prev, message]);
    });

    return () => {
      socket.current.off("messageReceived");
    };
  }, [chatId, user]);

  useEffect(() => {
    if(!user || !chatId) return;
    fetchChatData();
  }, [user, chatId])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatData]);

  const fetchChatData = async () => {
    dispatch(showLoader());
    try {
      const response = await FetchAPI(`chat/${chatId}`, {}, "GET");
      setChatData(response.data?.messages);
      setOtherUserData(
        response.data?.chat?.participants.find((item) => item._id !== userId),
      );
    } catch (err) {
      navigate("/connections");
    }
    dispatch(hideLoader());
  };

  const sendMessage = () => {
    if (!socket.current || !newMessage.trim()) return;
    socket.current.emit("sendMessage", {
      chatId,
      text: newMessage,
    });
    setNewMessage("");
  };

  return (
    <div className="flex justify-center items-center w-full h-[75vh] sm:h-[80vh]">
      <div className="flex flex-col w-full h-full sm:w-3/4 border border-gray-700 rounded-xl overflow-hidden">
        <div className="flex items-center gap-4 px-4 py-3 bg-base-100 border-b border-base-300 shadow-sm">
          {/* Avatar */}
          <div className="relative">
            <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-primary">
              <img
                alt="Profile Pic"
                src={otherUserData?.photoUrl}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Online dot (optional, for later) */}
            <span
              className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ${onlineUsers.includes(otherUserData?._id) ? "bg-green-500" : "bg-gray-400"} ring-2 ring-base-100`}
            ></span>
          </div>

          {/* Name + status */}
          <div className="flex flex-col gap-1">
            <span className="font-semibold text-lg leading-tight">
              {otherUserData?.firstName} {otherUserData?.lastName}
            </span>
            <span className="text-sm text-base-content/60">
              {onlineUsers.includes(otherUserData?._id)
                ? "Active Now"
                : "Offline"}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto custom-scroll p-4 space-y-1 bg-base-200">
          {chatData &&
            Array.isArray(chatData) &&
            chatData.map((msg, index) => {
              return msg.senderId === userId ? (
                <div key={index} className="chat chat-end p-3">
                  <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                      <img alt="Profile Pic" src={user?.photoUrl} />
                    </div>
                  </div>
                  <div className="chat-header">
                    {user?.firstName}
                    {/* <time className="text-xs opacity-50">12:46</time> */}
                  </div>
                  <div className="chat-bubble bg-green-200 text-black">
                    {msg.text}
                  </div>
                  {/* <div className="chat-footer opacity-50">Seen at 12:46</div> */}
                </div>
              ) : (
                <div key={index} className="chat chat-start p-3">
                  <div className="chat-image avatar">
                    <div className="w-10 rounded-full">
                      <img alt="Profile Pic" src={otherUserData?.photoUrl} />
                    </div>
                  </div>
                  <div className="chat-header">
                    {otherUserData?.firstName}
                    {/* <time className="text-xs opacity-50">12:45</time> */}
                  </div>
                  <div className="chat-bubble bg-gray-200 text-black">
                    {msg.text}
                  </div>
                  {/* <div className="chat-footer opacity-50">Delivered</div> */}
                </div>
              );
            })}
          <div ref={bottomRef}></div>
        </div>
        <div className="flex gap-3 items-center p-4 border-t border-gray-700 bg-base-100">
          <textarea
            className="field-sizing-content w-full resize-none rounded-md border p-2"
            rows="1"
            placeholder="Type your message here..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
          ></textarea>
          <button className="btn btn-primary" onClick={sendMessage}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
