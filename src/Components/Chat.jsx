import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { createSocketConnection, getSocket } from "../Utils/socket";
import FetchAPI from "../Helpers/FetchAPI";
import { showLoader, hideLoader } from "../Utils/uiSlice";

const Chat = () => {
  const [chatData, setChatData] = useState([]);
  const [workspaceState, setWorkspaceState] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [currPrompt, setCurrPrompt] = useState(workspaceState?.currentDraft?.text);
  const [otherUserData, setOtherUserData] = useState({});
  const params = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const onlineUsers = useSelector((store) => store.onlineUsers);
  const user = useSelector((store) => store.user);
  const userId = user?._id;
  const chatId = params?.chatId;

  const socket = useRef(null);
  const bottomRef = useRef(null);
  const scrollContainerRef = useRef(null); // New ref for the message window
  const isRemoteUpdate = useRef(false);

  let currentSocket = getSocket();

if (!currentSocket && user) {
   currentSocket = createSocketConnection(user._id);
}

socket.current = currentSocket;

  useEffect(() => {
    // socket.current = getSocket();
    console.log({
      user,
      socket: socket.current,
      chatId
    });
    
    console.log("Outside useeffect");
    if (!user || !chatId || !socket.current) return;
    console.log('inside useeffect');
    
    socket.current.emit("joinChat", { chatId });
    socket.current.emit("joinAIWorkspace", { workspaceId: chatId });

    socket.current.on("messageReceived", (message) => {
      setChatData((prev) => [...prev, message]);
    });

    socket.current.on("workspaceStateSynced", ( workspaceState ) => {
      setWorkspaceState(workspaceState);
      setCurrPrompt(workspaceState?.currentDraft?.text);
    });

    socket.current.on("promptSynced", ({ text, updatedBy }) => {
      console.log(typeof updatedBy, updatedBy);
console.log(typeof user._id, user._id);
      console.log(updatedBy, user._id);
      
      if(updatedBy == user?._id) return;
      isRemoteUpdate.current = true;
      setCurrPrompt(text);
    });

    socket.current.on("promptFinalized", ({ message }) => {
      setCurrPrompt("");
      setWorkspaceState((prev) => ({...prev, messages: [...prev.messages, message]}));
    });

    return () => {
      socket.current.off("messageReceived");
      socket.current.off("workspaceStateSynced");
      socket.current.off("promptSynced");
      socket.current.off("promptFinalized");
    };
  }, [chatId, user]);

  useEffect(() => {
    if (!user || !chatId) return;
    fetchChatData();
  }, [user, chatId]);

  // FIXED: TARGETED SCROLL
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatData]);

  useEffect(() => {

    if(isRemoteUpdate.current) {
      isRemoteUpdate.current = false;
      return;
    }

    const timer = setTimeout(() => {
      if(!chatId || !socket.current) return;
      console.log('EMITTING');
      
      socket.current.emit("promptUpdate", {
        workspaceId: chatId,
        text: currPrompt
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [currPrompt])

  const fetchChatData = async () => {
    dispatch(showLoader());
    try {
      const response = await FetchAPI(`chat/${chatId}`, {}, "GET");
      setChatData(response.data?.messages);
      setOtherUserData(
        response.data?.chat?.participants.find((item) => item._id !== userId)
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

  const submitPrompt = () => {
    if (!socket.current || !currPrompt.trim()) return;
    socket.current.emit("submitPrompt", { workspaceId: chatId, currPrompt });
  }

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const isOnline = onlineUsers.includes(otherUserData?._id);

  return (
    // min-h-screen container with flex-col to handle mobile browser toolbars
    <div className="flex flex-row gap-4 justify-between items-center w-full bg-slate-950 p-2 sm:p-4 overflow-hidden">
      
      {/* Main Chat Container - overflow-hidden is key here */}
      <div className="flex flex-9 flex-col h-[75vh] max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
        
        {/* Chat Header - Stays at top because it's outside the scrollable div */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/50 border-b border-slate-800 shadow-lg shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate("/connections")}
              className="sm:hidden text-slate-400 hover:text-white cursor-pointer"
            >
              ←
            </button>
            <div className="relative">
              <div className={`absolute -inset-0.5 rounded-full blur-sm opacity-30 transition-opacity ${isOnline ? 'bg-green-500' : 'bg-transparent'}`}></div>
              <img
                alt="Profile"
                src={otherUserData?.photoUrl || "https://ui-avatars.com/api/?name=User"}
                className="relative w-11 h-11 rounded-full object-cover border border-slate-700"
              />
              <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-slate-900 ${isOnline ? "bg-green-500" : "bg-slate-600"}`}></span>
            </div>

            <div className="flex flex-col text-left">
              <span className="font-bold text-slate-100 tracking-tight leading-tight">
                {otherUserData?.firstName} {otherUserData?.lastName}
              </span>
              <span className={`text-[10px] font-black uppercase tracking-widest ${isOnline ? "text-green-500" : "text-slate-500"}`}>
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>
          </div>
        </div>

        {/* Message Area - This is the only part that scrolls */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6 bg-slate-950/30"
        >
          {chatData?.map((msg, index) => {
            const isMe = msg.senderId === userId;
            return (
              <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                <div className={`flex items-end gap-2 max-w-[85%] sm:max-w-[70%] ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                  <img 
                    src={isMe ? user?.photoUrl : otherUserData?.photoUrl} 
                    className="w-6 h-6 rounded-full border border-slate-800 mb-1" 
                    alt="avatar" 
                  />
                  <div className="flex flex-col">
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      isMe 
                      ? "bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-br-none" 
                      : "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700"
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* Dummy div to ensure padding at bottom */}
          <div className="h-2"></div>
        </div>

        {/* Input Area - Stays at bottom */}
        <div className="p-4 bg-slate-900/80 border-t border-slate-800 shrink-0">
          <div className="flex gap-3 items-end max-w-4xl mx-auto">
            <textarea
              className="grow bg-slate-800/50 border border-slate-700 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-all resize-none max-h-32 custom-scrollbar"
              rows="1"
              placeholder="Write a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyPress}
            ></textarea>
            <button 
              className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95 disabled:opacity-50 cursor-pointer"
              onClick={sendMessage}
              disabled={!newMessage.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
          <p className="text-[9px] text-center text-slate-600 mt-2 font-mono uppercase tracking-[0.2em] hidden sm:block">
            Press Enter to Send
          </p>
        </div>
      </div>

      <div className="flex flex-3 flex-col h-[75vh] max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
        
        {/* Chat Header - Stays at top because it's outside the scrollable div */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-900/50 border-b border-slate-800 shadow-lg shrink-0">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img
                alt="Profile"
                src={"https://ui-avatars.com/api/?name=User"}
                className="relative w-11 h-11 rounded-full object-cover border border-slate-700"
              />
            </div>

            <div className="flex flex-col text-left">
              <span className="font-bold text-slate-100 tracking-tight leading-tight">
                DevCrewAI
              </span>
            </div>
          </div>
        </div>

        {/* Message Area - This is the only part that scrolls */}
        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6 bg-slate-950/30"
        >
          {workspaceState?.messages?.map((msg, index) => {
            const isUs = msg.senderRole === "user";
            return (
              <div key={index} className={`flex ${isUs ? "justify-end" : "justify-start"}`}>
                <div className={`flex items-end gap-2 max-w-[85%] sm:max-w-[70%] ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                  <img 
                    src={isUs ? user?.photoUrl : ""} 
                    className="w-6 h-6 rounded-full border border-slate-800 mb-1" 
                    alt="avatar" 
                  />
                  <div className="flex flex-col">
                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed shadow-sm ${
                      isUs 
                      ? "bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-br-none" 
                      : "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700"
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
          {/* Dummy div to ensure padding at bottom */}
          <div className="h-2"></div>
        </div>

        {/* Input Area - Stays at bottom */}
        <div className="p-4 bg-slate-900/80 border-t border-slate-800 shrink-0">
          <div className="flex gap-3 items-end max-w-4xl mx-auto">
            <textarea
              className="grow bg-slate-800/50 border border-slate-700 rounded-2xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-all resize-none max-h-32 custom-scrollbar"
              rows="1"
              placeholder="Write a message..."
              value={currPrompt}
              onChange={(e) => setCurrPrompt(e.target.value)}
              onKeyDown={handleKeyPress}
            ></textarea>
            <button 
              className="p-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition-all shadow-lg shadow-blue-900/20 active:scale-95 disabled:opacity-50 cursor-pointer"
              onClick={submitPrompt}
              disabled={!currPrompt?.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
          <p className="text-[9px] text-center text-slate-600 mt-2 font-mono uppercase tracking-[0.2em] hidden sm:block">
            Press Enter to Send
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chat;