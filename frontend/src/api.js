const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const registerUser = async (username, email, password) => {
  const res = await fetch(`${API_URL}/users/register`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ username, email, password })
  });
  return res.json();
};

export const loginUser = async (email, password) => {
  const res = await fetch(`${API_URL}/users/login`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ email, password })
  });
  return res.json();
};

export const createDeposit = async (token, wallets, amount) => {
  const res = await fetch(`${API_URL}/deposits`, {
    method: 'POST',
    headers: {
      'Content-Type':'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify({ wallets, amount })
  });
  return res.json();
};

export const getDeposits = async (token) => {
  const res = await fetch(`${API_URL}/deposits`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const getAllDeposits = async (token) => {
  const res = await fetch(`${API_URL}/admin/deposits`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};

export const adminAction = async (token, id, action) => {
  const res = await fetch(`${API_URL}/admin/${action}/${id}`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.json();
};
