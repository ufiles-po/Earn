import React, { useEffect, useState } from 'react';
import { getAllDeposits, adminAction } from '../api';
import { Box, Typography, Button, Card, CardContent } from '@mui/material';

export default function Admin() {
  const [deposits, setDeposits] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const load = async () => {
      const data = await getAllDeposits(token);
      setDeposits(data);
    };
    load();
  }, [token]);

  const handle = async (id, action) => {
    await adminAction(token, id, action);
    const data = await getAllDeposits(token);
    setDeposits(data);
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>Admin Panel (demo)</Typography>
      {deposits.map(d => (
        <Card key={d._id} sx={{ mb:2 }}>
          <CardContent>
            <Typography><strong>User:</strong> {d.userId?.email || 'N/A'}</Typography>
            <Typography><strong>Amount:</strong> ${d.initialAmount}</Typography>
            <Typography><strong>Status:</strong> {d.status}</Typography>
            <Button variant="contained" sx={{ mr:1, mt:1 }} onClick={()=>handle(d._id,'approve')}>Approve</Button>
            <Button variant="outlined" color="error" sx={{ mt:1 }} onClick={()=>handle(d._id,'reject')}>Reject</Button>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
