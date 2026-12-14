/**
 * keepAlive.js
 * Pings the backend every 10 minutes to prevent Render free-tier cold starts.
 */
import api from '../api/axios';

let intervalId = null;

export const startKeepAlive = () => {
  if (intervalId) return; // already running
  // Ping immediately on load
  api.get('/health').catch(() => {});
  // Then every 10 minutes
  intervalId = setInterval(() => {
    api.get('/health').catch(() => {});
  }, 10 * 60 * 1000);
};

export const stopKeepAlive = () => {
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
};
