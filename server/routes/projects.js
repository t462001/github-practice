const express = require('express');
const router = express.Router();
const Project = require('../models/Project');

// Get all projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a new project
router.post('/', async (req, res) => {
  const project = new Project({
    name: req.body.name,
    description: req.body.description,
    status: req.body.status,
    startDate: req.body.startDate,
    dueDate: req.body.dueDate,
    priority: req.body.priority,
    tags: req.body.tags,
    notes: req.body.notes
  });

  try {
    const newProject = await project.save();
    res.status(201).json(newProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Add a task to a project
router.post('/:id/tasks', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    project.tasks.push({
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      dueDate: req.body.dueDate,
      priority: req.body.priority
    });
    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update task status
router.patch('/:projectId/tasks/:taskId', async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);
    const task = project.tasks.id(req.params.taskId);
    if (req.body.status) {
      task.status = req.body.status;
      if (req.body.status === 'completed') {
        task.completed = true;
        task.completedAt = new Date();
      }
    }
    
    // Update project progress
    const completedTasks = project.tasks.filter(t => t.completed).length;
    project.progress = (completedTasks / project.tasks.length) * 100;
    
    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Update project
router.patch('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    Object.keys(req.body).forEach(key => {
      if (key !== 'tasks') {
        project[key] = req.body[key];
      }
    });
    const updatedProject = await project.save();
    res.json(updatedProject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete project
router.delete('/:id', async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;