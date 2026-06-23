import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { createSocketConnection, getSocket } from "../Utils/socket";
import FetchAPI from "../Helpers/FetchAPI";
import { showLoader, hideLoader } from "../Utils/uiSlice";
import MarkdownRenderer from "../Helpers/MarkdownRenderer";

const Chat = () => {
  const [chatData, setChatData] = useState([]);
  const [workspaceState, setWorkspaceState] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [currPrompt, setCurrPrompt] = useState(workspaceState?.currentDraft?.text);
  const [isPromptDisabled, setIsPromptDisabled] = useState(false);
  const [isEditOrApprove, setIsEditOrApprove] = useState(null);
  const [isEditApproveDisabled, setIsEditApproveDisabled] = useState(null);
  const [otherUserData, setOtherUserData] = useState({});
  const [errorMessage, setErrorMessage] = useState(null);
  const params = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const onlineUsers = useSelector((store) => store.onlineUsers);
  const user = useSelector((store) => store.user);
  const userId = user?._id;
  const chatId = params?.chatId;

  const socket = useRef(null);
  const bottomRef = useRef(null);
  const scrollContainerRef = useRef(null); 
  const workspaceScrollContainerRef = useRef(null); 
  const isRemoteUpdate = useRef(false);

  let currentSocket = getSocket();

  if (!currentSocket && user) {
    currentSocket = createSocketConnection(user._id);
  }

  socket.current = currentSocket;

  useEffect(() => {
    if (!user || !chatId || !socket.current) return;
    
    socket.current.emit("joinChat", { chatId });
    socket.current.emit("joinAIWorkspace", { workspaceId: chatId });

    socket.current.on("messageReceived", (message) => {
      setChatData((prev) => [...prev, message]);
    });

    socket.current.on("workspaceStateSynced", ( workspaceState ) => {
      setWorkspaceState(workspaceState);
      setCurrPrompt(workspaceState?.currentDraft?.text);
      setIsPromptDisabled((!workspaceState?.currentEditor && !workspaceState?.editRequester) || workspaceState?.currentEditor !== userId);
      
      setIsEditOrApprove(workspaceState?.currentEditor === userId && workspaceState?.editRequester ? "approve" : "edit");
      setIsEditApproveDisabled((workspaceState?.currentEditor === userId && !workspaceState?.editRequester) || workspaceState?.editRequester === userId);
    });

    socket.current.on("editControlTransferred", ({ currentEditor, editRequester }) => {
      setIsPromptDisabled((!currentEditor && !editRequester) || currentEditor !== userId);
      setIsEditOrApprove(currentEditor === userId && editRequester ? "approve" : "edit");
      setIsEditApproveDisabled((currentEditor === userId && !editRequester) || editRequester === userId);
    })

    socket.current.on("promptSynced", ({ text, updatedBy }) => {
      if(updatedBy == user?._id) return;
      isRemoteUpdate.current = true;
      setCurrPrompt(text);
    });

    socket.current.on("promptFinalized", ({ message }) => {
      setCurrPrompt("");
      setWorkspaceState((prev) => ({...prev, messages: [...prev.messages, message]}));
    });

    socket.current.on("responseGenerated", ({ message }) => {
      setWorkspaceState((prev) => ({...prev, messages: [...prev.messages, message]}));
    });

    socket.current.on("workspaceError", (err) => {
      setErrorMessage(err.message);
      setTimeout(() => {
        setErrorMessage(null);
      }, 3000);
    })

    return () => {
      socket.current.off("messageReceived");
      socket.current.off("workspaceStateSynced");
      socket.current.off("editControlTransferred");
      socket.current.off("promptSynced");
      socket.current.off("promptFinalized");
      socket.current.off("responseGenerated");
      socket.current.off("workspaceError");
    };
  }, [chatId, user]);

  useEffect(() => {
    if (!user || !chatId) return;
    fetchChatData();
  }, [user, chatId]);

  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        top: scrollContainerRef.current.scrollHeight,
        behavior: "smooth",
      });
    }
  }, [chatData]);

  useEffect(() => {
    if(workspaceScrollContainerRef.current) {
      workspaceScrollContainerRef.current.scrollTo({
        top: workspaceScrollContainerRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  }, [workspaceState]);

  useEffect(() => {
    if(isRemoteUpdate.current) {
      isRemoteUpdate.current = false;
      return;
    }

    const timer = setTimeout(() => {
      if(!chatId || !socket.current) return;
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
      console.error(err);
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

  const handleEditOrApprove = () => {
    if(!socket.current) return;
    socket.current.emit("editControlActivity", { workspaceId: chatId });
  }

  const submitPrompt = () => {
    if (!socket.current || !currPrompt.trim()) return;
    socket.current.emit("submitPrompt", { workspaceId: chatId, prompt: currPrompt });
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleWorkspaceKeyPress = (e) => {
    if(e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      submitPrompt();
    }
  };

  const isOnline = onlineUsers.includes(otherUserData?._id);

  return (
    <div className="relative flex-1 w-full h-full flex flex-col lg:flex-row gap-5 p-4 md:p-6 overflow-y-auto lg:overflow-hidden font-sans selection:bg-indigo-500/30">
      
      <div className="absolute inset-0 z-0 pointer-events-none fixed">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-200/40 to-purple-100/40 blur-[120px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-200/40 to-cyan-100/40 blur-[120px]" />
      </div>
      
      <div className="relative z-10 flex flex-col w-full lg:flex-1 max-w-4xl mx-auto h-[65vh] lg:h-full bg-white/70 backdrop-blur-2xl border border-slate-200/80 rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] overflow-hidden shrink-0 lg:min-h-0">
        
        <div className="flex items-center justify-between px-6 py-4 bg-white/60 backdrop-blur-xl border-b border-slate-200/60 shadow-sm shrink-0 z-10">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate("/connections")}
              className="lg:hidden flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <div className="relative group cursor-pointer">
              <div className={`absolute -inset-1 rounded-full blur-sm opacity-40 transition-opacity ${isOnline ? 'bg-emerald-400' : 'bg-transparent'}`}></div>
              <img
                alt="Profile"
                src={otherUserData?.photoUrl || "https://ui-avatars.com/api/?name=User"}
                className="relative w-11 h-11 rounded-full object-cover ring-2 ring-white shadow-sm"
              />
              <span className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white ${isOnline ? "bg-emerald-500" : "bg-slate-400"}`}></span>
            </div>

            <div className="flex flex-col text-left">
              <span className="font-bold text-slate-900 tracking-tight leading-tight">
                {otherUserData?.firstName} {otherUserData?.lastName}
              </span>
              <span className={`text-[10px] font-bold uppercase tracking-widest ${isOnline ? "text-emerald-500" : "text-slate-400"}`}>
                {isOnline ? "Online" : "Offline"}
              </span>
            </div>
          </div>
        </div>

        <div 
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6 bg-slate-50/40 relative"
        >
          {chatData && chatData.length > 0 ? (
            <>
              {chatData.map((msg, index) => {
                const isMe = msg.senderId === userId;
                return (
                  <div key={index} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div className={`flex items-end gap-2.5 max-w-[85%] sm:max-w-[75%] ${isMe ? "flex-row-reverse" : "flex-row"}`}>
                      <img 
                        src={isMe ? user?.photoUrl : otherUserData?.photoUrl} 
                        className="w-7 h-7 rounded-full ring-2 ring-white shadow-sm mb-1 object-cover" 
                        alt="avatar" 
                      />
                      <div className="flex flex-col min-w-0">
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm break-words ${
                          isMe 
                          ? "bg-gradient-to-b from-indigo-500 to-indigo-600 text-white rounded-br-sm ring-1 ring-inset ring-white/20" 
                          : "bg-white text-slate-800 rounded-bl-sm border border-slate-200/80"
                        }`}>
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="h-2"></div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 animate-in fade-in duration-700">
              <div className="relative w-24 h-24 mb-6">
                <div className="absolute inset-0 bg-slate-200 rounded-full animate-pulse opacity-50"></div>
                <img 
                  src={otherUserData?.photoUrl || "https://ui-avatars.com/api/?name=User"} 
                  className="relative w-full h-full rounded-full object-cover ring-4 ring-white shadow-[0_8px_30px_rgb(0,0,0,0.12)]" 
                  alt="avatar" 
                />
                <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-2 shadow-sm ring-1 ring-slate-900/5">
                  <svg className="w-5 h-5 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5"><path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Say Hello</h3>
              <p className="text-sm font-medium text-slate-500 mt-2 max-w-[260px] leading-relaxed">
                This is the beginning of your conversation with {otherUserData?.firstName}. Start networking!
              </p>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 bg-white/60 backdrop-blur-xl border-t border-slate-200/60 shrink-0">
          <div className="flex gap-3 items-end max-w-4xl mx-auto relative group">
            <textarea
              className="grow bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none max-h-32 custom-scrollbar font-medium placeholder:text-slate-400 shadow-sm hover:border-slate-300"
              rows="1"
              placeholder="Write a message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyPress}
            ></textarea>
            <button 
              className="p-3.5 bg-gradient-to-b from-slate-800 to-slate-900 text-white rounded-xl transition-all shadow-[0_8px_20px_-6px_rgba(15,23,42,0.3)] ring-1 ring-inset ring-white/10 hover:from-slate-700 hover:to-slate-800 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shrink-0"
              onClick={sendMessage}
              disabled={!newMessage.trim()}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-[-1px] translate-y-[1px]">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-2.5 font-bold uppercase tracking-widest hidden sm:block">
            Press Enter to Send
          </p>
        </div>
      </div>

      <div className="relative z-10 flex flex-col w-full lg:flex-1 max-w-4xl mx-auto h-[65vh] lg:h-full bg-white/70 backdrop-blur-2xl border border-slate-200/80 rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.08)] overflow-hidden shrink-0 lg:min-h-0">
        
        <div className="flex items-center justify-between px-6 py-4 bg-white/60 backdrop-blur-xl border-b border-slate-200/60 shadow-sm shrink-0 z-10">
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-full bg-gradient-to-b from-indigo-500 to-indigo-600 text-white shadow-md ring-2 ring-white">
              <span className="text-xl">⚡</span>
              <span className="absolute bottom-0 right-0 block h-3 w-3 rounded-full ring-2 ring-white bg-emerald-500"></span>
            </div>

            <div className="flex flex-col text-left">
              <span className="font-black text-slate-900 tracking-tight leading-tight">
                DevCrew<span className="text-indigo-600">AI</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-500">
                Workspace Active
              </span>
            </div>
          </div>
        </div>

        <div 
          ref={workspaceScrollContainerRef}
          className="flex-1 overflow-y-auto custom-scrollbar p-4 sm:p-6 space-y-6 bg-slate-50/40 relative"
        >
          {workspaceState?.messages && workspaceState.messages.length > 0 ? (
            <>
              {workspaceState.messages.map((msg, index) => {
                const isUs = msg.senderRole === "user";
                return (
                  <div key={index} className={`flex ${isUs ? "justify-end" : "justify-start"}`}>
                    <div className={`flex items-end gap-2.5 max-w-[90%] sm:max-w-[80%] ${isUs ? "flex-row-reverse" : "flex-row"}`}>
                      <div className="shrink-0 mb-1">
                        {isUs ? (
                          <img 
                            src={msg.senderId === userId ? user?.photoUrl : otherUserData?.photoUrl} 
                            className="w-7 h-7 rounded-full ring-2 ring-white shadow-sm object-cover" 
                            alt="avatar" 
                          />
                        ) : (
                          <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-b from-slate-800 to-slate-900 text-white text-[10px] ring-2 ring-white shadow-sm">
                            ⚡
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col min-w-0 max-w-full">
                        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm overflow-x-auto custom-scrollbar ${
                          isUs 
                          ? "bg-gradient-to-b from-indigo-500 to-indigo-600 text-white rounded-br-sm ring-1 ring-inset ring-white/20" 
                          : "bg-white text-slate-800 rounded-bl-sm border border-slate-200/80"
                        }`}>
                          <div className="prose prose-sm max-w-full prose-pre:bg-slate-900 prose-pre:text-slate-100 prose-code:text-indigo-600 prose-pre:overflow-x-auto custom-scrollbar">
                            <MarkdownRenderer markdownContent={msg.content} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div className="h-2"></div>
            </>
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 animate-in fade-in duration-700">
              <div className="relative w-24 h-24 mb-6 rounded-[2rem] bg-gradient-to-br from-indigo-50 to-white flex items-center justify-center border border-indigo-100 shadow-[0_8px_30px_rgb(0,0,0,0.08)] ring-1 ring-black/5 group-hover:scale-105 transition-transform">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-[2rem] blur-xl"></div>
                <span className="relative text-4xl drop-shadow-sm">⚡</span>
              </div>
              <h3 className="text-xl font-black text-slate-900 tracking-tight">Workspace Ready</h3>
              <p className="text-sm font-medium text-slate-500 mt-2 max-w-[280px] leading-relaxed">
                Prompt DevCrewAI to generate code, review architecture, or brainstorm ideas together.
              </p>
            </div>
          )}
        </div>

        <div className="p-4 sm:p-5 bg-white/60 backdrop-blur-xl border-t border-slate-200/60 shrink-0">
          <div className="flex gap-3 items-end max-w-4xl mx-auto relative group">
            
            {isEditOrApprove === "approve" && (
              <div className="absolute bottom-full left-0 w-full pb-4 z-20 animate-in slide-in-from-bottom-2 fade-in duration-300">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-2xl bg-white/95 backdrop-blur-xl border border-amber-200/60 shadow-[0_20px_40px_-10px_rgba(245,158,11,0.15)] ring-1 ring-amber-500/10">
                  <div className="flex items-center gap-3.5">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-b from-amber-400 to-amber-500 text-white shadow-md ring-2 ring-white shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="drop-shadow-sm">
                        <path d="M12 20h9"></path>
                        <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 tracking-tight">
                        {otherUserData?.firstName || "Your partner"} requested edit access
                      </p>
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-0.5">
                        Review draft before approving
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-end w-full sm:w-auto shrink-0">
                    <button
                      onClick={handleEditOrApprove}
                      className="px-5 py-2.5 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white rounded-xl transition-all shadow-[0_8px_20px_-6px_rgba(16,185,129,0.4)] ring-1 ring-inset ring-white/20 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 font-bold text-xs"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      Approve Edit
                    </button>
                  </div>
                </div>
              </div>
            )}

            <textarea
              className="grow bg-slate-50 border border-slate-200/80 rounded-2xl px-4 py-3.5 text-sm text-slate-900 focus:bg-white focus:outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all resize-none max-h-32 custom-scrollbar font-medium placeholder:text-slate-400 shadow-sm hover:border-slate-300"
              rows="1"
              placeholder="Prompt the workspace..."
              value={currPrompt}
              onChange={(e) => setCurrPrompt(e.target.value)}
              onKeyDown={handleWorkspaceKeyPress}
              disabled={isPromptDisabled}
            ></textarea>

            {isEditOrApprove === "approve" ? (
              <button 
                className="p-3.5 bg-gradient-to-b from-emerald-500 to-emerald-600 text-white rounded-xl transition-all shadow-[0_8px_20px_-6px_rgba(16,185,129,0.4)] ring-1 ring-inset ring-white/20 hover:from-emerald-600 hover:to-emerald-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shrink-0"
                onClick={handleEditOrApprove}
                disabled={isEditApproveDisabled}
                title="Approve"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </button>
            ) : (
              <button 
                className="p-3.5 bg-gradient-to-b from-slate-700 to-slate-800 text-white rounded-xl transition-all shadow-[0_8px_20px_-6px_rgba(30,41,59,0.4)] ring-1 ring-inset ring-white/20 hover:from-slate-800 hover:to-slate-900 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shrink-0"
                onClick={handleEditOrApprove}
                disabled={isEditApproveDisabled}
                title="Edit"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </button>
            )}

            <button 
              className="p-3.5 bg-gradient-to-b from-indigo-500 to-indigo-600 text-white rounded-xl transition-all shadow-[0_8px_20px_-6px_rgba(79,70,229,0.4)] ring-1 ring-inset ring-white/20 hover:from-indigo-600 hover:to-indigo-700 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center shrink-0"
              onClick={submitPrompt}
              disabled={!currPrompt?.trim() || isPromptDisabled}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-[-1px] translate-y-[1px]">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-2.5 font-bold uppercase tracking-widest hidden sm:block">
            Press Enter to Prompt AI
          </p>
        </div>
      </div>

      {(errorMessage) && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[100] pointer-events-none w-full max-w-sm px-4">
          <div className={`alert rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.15)] px-6 py-4 flex items-center gap-3 ring-1 backdrop-blur-xl border-rose-200 bg-rose-50/95 text-rose-600 ring-rose-500/10`}>
            <span className="relative flex h-2 w-2 shrink-0">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-rose-400`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 bg-rose-500`}></span>
            </span>
            <span className="text-[10px] font-black uppercase tracking-widest leading-none">
              {errorMessage}
            </span>
          </div>
        </div>
      )}

    </div>
  );
};

export default Chat;