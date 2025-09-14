import React, { useState, useEffect } from 'react';
import { Typography, Paper, Box, Stepper, Step, StepLabel, StepContent, Button, TextField, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const defaultGoals = [
  {
    id: 1,
    title: 'Learn a new programming language',
    steps: [
      { id: '1-1', text: 'Research and choose a language', done: false },
    ],
  },
  {
    id: 2,
    title: 'Build a project',
    steps: [{ id: '2-1', text: 'Create a small application', done: false }],
  },
];

const ProjectAndGoalManagement = () => {
  const [goals, setGoals] = useState(() => {
    try {
      const raw = localStorage.getItem('goals');
      return raw ? JSON.parse(raw) : defaultGoals;
    } catch (e) {
      return defaultGoals;
    }
  });
  const [newGoal, setNewGoal] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('goals', JSON.stringify(goals));
    } catch (e) {
      console.error('Failed to persist goals', e);
    }
  }, [goals]);

  const addGoal = () => {
    if (!newGoal.trim()) return;
    setGoals([...goals, { id: Date.now(), title: newGoal, steps: [] }]);
    setNewGoal('');
  };

  const addStep = (goalId, text) => {
    setGoals(goals.map(g => g.id === goalId ? { ...g, steps: [...g.steps, { id: Date.now().toString(), text, done: false }] } : g));
  };

  const toggleStep = (goalId, stepId) => {
    setGoals(goals.map(g => g.id === goalId ? { ...g, steps: g.steps.map(s => s.id === stepId ? { ...s, done: !s.done } : s) } : g));
  };

  const deleteGoal = (id) => setGoals(goals.filter(g => g.id !== id));

  return (
    <Paper sx={{ p: 2, height: '100%', overflow: 'auto' }}>
      <Typography variant="h6">Project & Goal Management</Typography>
      <Box sx={{ display: 'flex', gap: 1, my: 2 }}>
        <TextField fullWidth size="small" placeholder="New goal title" value={newGoal} onChange={(e) => setNewGoal(e.target.value)} />
        <Button variant="contained" onClick={addGoal}>Add</Button>
      </Box>
      {goals.map((goal) => (
        <Box key={goal.id} sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="subtitle1">{goal.title}</Typography>
            <IconButton onClick={() => deleteGoal(goal.id)}><DeleteIcon /></IconButton>
          </Box>
          <Stepper activeStep={-1} orientation="vertical">
            {goal.steps.map((step) => (
              <Step key={step.id} expanded>
                <StepLabel>{step.text}</StepLabel>
                <StepContent>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button onClick={() => toggleStep(goal.id, step.id)}>{step.done ? 'Undo' : 'Mark Done'}</Button>
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <TextField size="small" placeholder="Add step" onKeyDown={(e) => { if (e.key === 'Enter') { addStep(goal.id, e.target.value); e.target.value = ''; } }} />
          </Box>
        </Box>
      ))}
    </Paper>
  );
};

export default ProjectAndGoalManagement;
