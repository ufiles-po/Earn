import React, { useState } from 'react';
import { registerUser } from '../api';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Box, Typography } from '@mui/material';

export default function Register() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await registerUser(username, email, password);
    if (res.message === 'User registered') {
      navigate('/login');
    } else {
      setMsg(res.message || 'Error');
    }
  };

  return (
    <Box maxWidth={480} mx="auto">
      <Typography variant="h5" gutterBottom>Register</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Username" fullWidth margin="normal" value={username} onChange={(e)=>setUsername(e.target.value)} />
        <TextField label="Email" fullWidth margin="normal" value={email} onChange={(e)=>setEmail(e.target.value)} />
        <TextField label="Password" type="password" fullWidth margin="normal" value={password} onChange={(e)=>setPassword(e.target.value)} />
        <Button variant="contained" type="submit" sx={{ mt: 2 }}>Create Account</Button>
        {msg && <Typography color="error" sx={{ mt:2 }}>{msg}</Typography>}
      </form>
    </Box>
  );
}
