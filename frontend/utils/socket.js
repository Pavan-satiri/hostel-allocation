import { io } from 'socket.io-client';

const SOCKET_URL = typeof window !== 'undefined' && window.location.hostname === 'localhost'
  ? 'http://localhost:5000'
  : 'http://localhost:5000';

export const socket = io(SOCKET_URL, {
  autoConnect: true,
  transports: ['websocket', 'polling'],
  reconnectionAttempts: 20,
  reconnectionDelay: 1000
});

socket.on('connect', () => {
  console.log('🟢 [Socket.io Client] Connected to real-time server:', socket.id);
});

socket.on('disconnect', () => {
  console.log('🔴 [Socket.io Client] Disconnected from server');
});

export const emitRealtimeSync = (eventName, data) => {
  if (socket) {
    socket.emit(eventName, data);
  }
};
