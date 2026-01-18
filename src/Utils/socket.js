import { io } from "socket.io-client";
const BASE_URL = import.meta.env.VITE_SOCKET_BASE_URL;

let socket = null;

export const createSocketConnection = (userId) => {

    console.log('base url: ', BASE_URL);

    if(!socket) {
         socket = io(BASE_URL, {
           path: "/socket.io/",
           transports: ["websocket"],   
           credentials: 'include',
           withCredentials: true
        });
        socket.emit("registerUser");
    } else {
        socket.emit("registerUser", { userId });
    }
    return socket;

    // return io(BASE_URL);
};

export const disconnectSocket = () => {
    if(socket) {
        socket.disconnect();
        socket = null;
    }
}

export const getSocket = () => socket;