const http = require('http');

http.get('http://localhost:5173/src/pages/admin/Attendance.jsx', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    if (res.statusCode !== 200) {
      console.log('Error status:', res.statusCode);
      console.log('Error output:', data.substring(0, 500));
    } else {
      console.log('Success! No Vite compile error for Attendance.jsx.');
    }
  });
}).on('error', err => console.log('Fetch error:', err.message));
