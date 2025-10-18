import React, { useEffect, useState } from 'react';
import { getDeposits } from '../api';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Card, CardContent } from '@mui/material';

export default function Dashboard() {
  const [deposits, setDeposits] = useState([]);
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate('/login');
    const load = async () => {
      const data = await getDeposits(token);
      setDeposits(data);
    };
    load();
  }, [token, navigate]);

  const total = deposits.reduce((s,d)=>s + (d.currentAmount || d.initialAmount || 0), 0);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Dashboard</Typography>
      <Typography variant="h6">Total Balance: ${total.toFixed(2)}</Typography>
      <Button variant="contained" component={Link} to="/deposit" sx={{ mt:2 }}>New Deposit</Button>

      <Box sx={{ mt:3 }}>
        {deposits.map(d => (
          <Card key={d._id} sx={{ mb:2 }}>
            <CardContent>
              <Typography><strong>Wallets:</strong> {d.wallets.join(', ')}</Typography>
              <Typography><strong>Amount:</strong> ${d.currentAmount || d.initialAmount}</Typography>
              <Typography><strong>Status:</strong> {d.status}</Typography>
              <Typography variant="caption">Created: {new Date(d.createdAt).toLocaleString()}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
}
