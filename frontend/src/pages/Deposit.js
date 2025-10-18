import React, { useState } from 'react';
import { createDeposit } from '../api';
import { useNavigate } from 'react-router-dom';
import { TextField, Button, Box, Typography } from '@mui/material';

export default function Deposit() {
  const [wallets, setWallets] = useState('');
  const [amount, setAmount] = useState('');
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createDeposit(token, wallets.split(',').map(w=>w.trim()), Number(amount));
    alert('Demo deposit created');
    navigate('/dashboard');
  };

  return (
    <Box maxWidth={480} mx="auto">
      <Typography variant="h5" gutterBottom>Make Demo Deposit</Typography>
      <form onSubmit={handleSubmit}>
        <TextField label="Wallets (comma separated)" fullWidth margin="normal" value={wallets} onChange={(e)=>setWallets(e.target.value)} />
        <TextField label="Amount (USD)" fullWidth margin="normal" type="number" value={amount} onChange={(e)=>setAmount(e.target.value)} />
        <Button variant="contained" type="submit" sx={{ mt:2 }}>Create Deposit</Button>
      </form>
    </Box>
  );
}
