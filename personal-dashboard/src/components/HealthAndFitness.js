import React, { useState, useEffect } from 'react';
import { Typography, Paper, Box, Grid, CircularProgress } from '@mui/material';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { fetchHealthData } from '../api/healthApi';

const HealthAndFitness = () => {
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getData = async () => {
      try {
        const data = await fetchHealthData();
        setHealthData(data);
      } catch (error) {
        console.error("Error fetching health data:", error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  if (loading) {
    return (
      <Paper sx={{ p: 2, height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <CircularProgress />
      </Paper>
    );
  }

  if (!healthData) {
    return (
      <Paper sx={{ p: 2, height: '100%' }}>
        <Typography variant="h6">Health & Fitness</Typography>
        <Typography>Could not load health data.</Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 2, height: '100%' }}>
      <Typography variant="h6">Health & Fitness</Typography>
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Typography variant="subtitle1">Steps</Typography>
          <Typography variant="h4">{healthData.steps.toLocaleString()}</Typography>
        </Grid>
        <Grid item xs={6}>
          <Typography variant="subtitle1">Workouts</Typography>
          <Typography variant="h4">{healthData.workouts}</Typography>
        </Grid>
      </Grid>
      <Box sx={{ mt: 2 }}>
        <Typography variant="subtitle1">Sleep</Typography>
        <ResponsiveContainer width="100%" height={150}>
          <LineChart data={healthData.sleepData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="hours" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </Paper>
  );
};

export default HealthAndFitness;
