const API_URL = 'http://localhost:5000/api';

// Authentication Functions
const register = async (name, email, password) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Registration failed');
  return data;
};

const login = async (email, password) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Login failed');
  return data;
};

const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  window.location.href = 'login.html';
};

const getToken = () => localStorage.getItem('token');

// File Operation Functions
const uploadFile = async (file, expiryTime) => {
  const formData = new FormData();
  formData.append('file', file);
  if (expiryTime) formData.append('expiryTime', expiryTime);

  const res = await fetch(`${API_URL}/files/upload`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${getToken()}`,
    },
    body: formData,
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Upload failed');
  return data;
};

const getHistory = async () => {
  const res = await fetch(`${API_URL}/files/history`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Failed to fetch history');
  return data;
};

const downloadFile = async (cid, fileName) => {
  const res = await fetch(`${API_URL}/files/retrieve/${cid}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  
  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to download file');
  }

  const blob = await res.blob();
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.URL.revokeObjectURL(url);
};

// Expose globally
window.api = {
  register,
  login,
  logout,
  uploadFile,
  getHistory,
  downloadFile
};
