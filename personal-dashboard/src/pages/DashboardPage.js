import React from 'react';
import { Responsive, WidthProvider } from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Paper, Typography, Box } from '@mui/material';
import HabitTracker from '../components/HabitTracker';
import Reminders from '../components/Reminders';
import DailyJournaling from '../components/DailyJournaling';

import MoneyManager from '../components/MoneyManager';

import Book from '../components/Book';
import HealthAndFitness from '../components/HealthAndFitness';
import SkillsAndLearningHub from '../components/SkillsAndLearningHub';
import PersonalCRM from '../components/PersonalCRM';
import ProjectAndGoalManagement from '../components/ProjectAndGoalManagement';
import IdeasAndThoughts from '../components/IdeasAndThoughts';
import GlobalAIAssistant from '../components/GlobalAIAssistant';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardPage = () => {
  const layout = [
    { i: 'a', x: 0, y: 0, w: 4, h: 2 },
    { i: 'b', x: 4, y: 0, w: 4, h: 2 },
    { i: 'c', x: 8, y: 0, w: 4, h: 2 },
    { i: 'd', x: 0, y: 2, w: 4, h: 2 },
    { i: 'e', x: 4, y: 2, w: 4, h: 2 },
    { i: 'f', x: 8, y: 2, w: 4, h: 2 },
    { i: 'g', x: 0, y: 4, w: 4, h: 2 },
    { i: 'h', x: 4, y: 4, w: 4, h: 2 },
    { i: 'j', x: 8, y: 4, w: 4, h: 2 },
  ];

  return (
    <Box sx={{ flexGrow: 1, p: 2 }}>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      <ResponsiveGridLayout className="layout" layouts={{ lg: layout }}
        breakpoints={{ lg: 1200, md: 996, sm: 768, xs: 480, xxs: 0 }}
        cols={{ lg: 12, md: 10, sm: 6, xs: 4, xxs: 2 }}>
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
        <div key="f">
          <HealthAndFitness />
        </div>
        <div key="g">
          <SkillsAndLearningHub />
        </div>
        <div key="h">
          <PersonalCRM />
        </div>
        <div key="j">
          <IdeasAndThoughts />
        </div>
        <div key="i">
          <ProjectAndGoalManagement />
        </div>
      </ResponsiveGridLayout>
      <GlobalAIAssistant />
    </Box>
  );
};

export default DashboardPage;