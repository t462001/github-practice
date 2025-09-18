import React, { useState, useEffect } from 'react';
import { Typography, Paper, Box, Stepper, Step, StepLabel, StepContent, Button, TextField, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { getProjects, addProject, deleteProject, addTask, updateTask } from '../api/projectApi';

const ProjectManagement = () => {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState('');

  useEffect(() => {
    const fetchProjects = async () => {
      const fetchedProjects = await getProjects();
      setProjects(fetchedProjects);
    };
    fetchProjects();
  }, []);

  const handleAddProject = async () => {
    if (!newProject.trim()) return;
    const addedProject = await addProject({ name: newProject });
    setProjects([...projects, addedProject]);
    setNewProject('');
  };

  const handleDeleteProject = async (id) => {
    await deleteProject(id);
    setProjects(projects.filter(p => p._id !== id));
  };

  const handleAddTask = async (projectId, text) => {
    if (!text.trim()) return;
    const updatedProject = await addTask(projectId, { title: text });
    setProjects(projects.map(p => p._id === projectId ? updatedProject : p));
  };

  const handleToggleTask = async (projectId, taskId, status) => {
    const newStatus = status === 'completed' ? 'todo' : 'completed';
    const updatedProject = await updateTask(projectId, taskId, { status: newStatus });
    setProjects(projects.map(p => p._id === projectId ? updatedProject : p));
  };

  return (
    <Paper sx={{ p: 2, height: '100%', overflow: 'auto' }}>
      <Typography variant="h6">Project & Goal Management</Typography>
      <Box sx={{ display: 'flex', gap: 1, my: 2 }}>
        <TextField fullWidth size="small" placeholder="New project title" value={newProject} onChange={(e) => setNewProject(e.target.value)} />
        <Button variant="contained" onClick={handleAddProject}>Add</Button>
      </Box>
      {projects.map((project) => (
        <Box key={project._id} sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="subtitle1">{project.name}</Typography>
            <IconButton onClick={() => handleDeleteProject(project._id)}><DeleteIcon /></IconButton>
          </Box>
          <Stepper activeStep={-1} orientation="vertical">
            {project.tasks.map((task) => (
              <Step key={task._id} expanded>
                <StepLabel>{task.title}</StepLabel>
                <StepContent>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button onClick={() => handleToggleTask(project._id, task._id, task.status)}>{task.status === 'completed' ? 'Undo' : 'Mark Done'}</Button>
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>
          <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
            <TextField size="small" placeholder="Add task" onKeyDown={(e) => { if (e.key === 'Enter') { handleAddTask(project._id, e.target.value); e.target.value = ''; } }} />
          </Box>
        </Box>
      ))}
    </Paper>
  );
};

export default ProjectManagement;
