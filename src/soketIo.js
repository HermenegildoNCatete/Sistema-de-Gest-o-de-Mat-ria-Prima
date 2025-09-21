import { io } from "socket.io-client";
const url = import.meta.env.VITE_API_ENDPOINT_BACKAND
export const Socket =()=>io(url)