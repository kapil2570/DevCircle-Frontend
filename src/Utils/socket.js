import { io } from "socket.io-client";
const BASE_URL = import.meta.env.VITE_SOCKET_BASE_URL;

let socket = null;

export const createSocketConnection = (userId) => {
    if(!socket) {
         socket = io(BASE_URL, {
           path: "/socket.io/",
           transports: ["websocket"],   
           credentials: 'include',
           withCredentials: true
        });
    }
    return socket;
};

export const disconnectSocket = () => {
    if(socket) {
        socket.disconnect();
        socket = null;
    }
}

export const getSocket = () => socket;