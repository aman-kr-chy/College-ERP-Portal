/**
 * Builds an absolute API URL for links opened via window.open() or <a href>.
 *
 * These are plain browser navigations, so axios cannot attach the
 * Authorization header. The backend accepts ?token= on these download routes
 * only, and still enforces the same role and ownership checks.
 */
const apiBase = () => import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const downloadUrl = (path, extraToken) => {
  const token = extraToken || localStorage.getItem('token');
  const url = new URL(`${apiBase()}${path}`, window.location.origin);
  if (token) url.searchParams.set('token', token);
  return url.toString();
};

export default downloadUrl;
