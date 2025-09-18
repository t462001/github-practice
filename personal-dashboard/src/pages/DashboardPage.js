import React, { useState, useEffect } from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Paper, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import HabitTracker from '../components/HabitTracker';
import Reminders from '../components/Reminders';
import DailyJournaling from '../components/DailyJournaling';
import MoneyManager from '../components/MoneyManager';
import Book from '../components/Book';
import PersonalCRM from '../components/PersonalCRM';
import ProjectManagement from '../components/ProjectManagement';
import { logout } from '../api/authApi';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardPage = () => {
  const navigate = useNavigate();
  const [layout, setLayout] = useState(() => {
    try {
      const raw = localStorage.getItem('dashboardLayout');
      return raw ? JSON.parse(raw) : {
        lg: [
          { i: 'a', x: 0, y: 0, w: 4, h: 2 },
          { i: 'b', x: 4, y: 0, w: 4, h: 2 },
          { i: 'c', x: 8, y: 0, w: 4, h: 2 },
          { i: 'd', x: 0, y: 2, w: 4, h: 2 },
          { i: 'e', x: 4, y: 2, w: 4, h: 2 },
          { i: 'h', x: 4, y: 4, w: 4, h: 2 },
          { i: 'i', x: 8, y: 2, w: 4, h: 2 },
        ]
      };
    } catch (e) {
      return {
        lg: [
          { i: 'a', x: 0, y: 0, w: 4, h: 2 },
          { i: 'b', x: 4, y: 0, w: 4, h: 2 },
          { i: 'c', x: 8, y: 0, w: 4, h: 2 },
          { i: 'd', x: 0, y: 2, w: 4, h: 2 },
          { i: 'e', x: 4, y: 2, w: 4, h: 2 },
          { i: 'h', x: 4, y: 4, w: 4, h: 2 },
          { i: 'i', x: 8, y: 2, w: 4, h: 2 },
        ]
      };
    }
  });

  const handleLayoutChange = (newLayout) => {
    try {
      localStorage.setItem('dashboardLayout', JSON.stringify({ lg: newLayout }));
      setLayout({ lg: newLayout });
    } catch (e) {
      console.error('Failed to persist layout', e);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Button variant="contained" onClick={handleLogout}>Logout</Button>
      </Box>
      <ResponsiveGridLayout
        className="layout"
        layouts={layout}
        onLayoutChange={(layout, layouts) => handleLayoutChange(layout)}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}
        isDraggable
        isResizable
      >
        <div key="a">
          <Paper sx={{ p: 2, height: '100%' }}>
            <HabitTracker />
          </Paper>
        </div>
        <div key="b">
          <Paper sx={{ p: 2, height: '100%' }}>
            <Reminders />
          </Paper>
        </div>
        <div key="c">
          <Paper sx={{ p: 2, height: '100%' }}>
            <DailyJournaling />
          </Paper>
        </div>
        <div key="d">
          <MoneyManager />
        </div>
        <div key="e">
          <Book />
        </div>
        <div key="h">
          <PersonalCRM />
        </div>
        <div key="i">
          <ProjectManagement />
        </div>
      </ResponsiveGridLayout>
    </Box>
  );
};

export default DashboardPage;