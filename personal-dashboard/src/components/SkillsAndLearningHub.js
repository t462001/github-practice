import React, { useState } from 'react';
import { Typography, Paper, Box } from '@mui/material';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';

const initialColumns = {
  'to-learn': {
    name: 'To Learn',
    items: [{ id: '1', content: 'React Hooks' }, { id: '2', content: 'GraphQL' }],
  },
  'learning': {
    name: 'Learning',
    items: [{ id: '3', content: 'TypeScript' }],
  },
  'learned': {
    name: 'Learned',
    items: [{ id: '4', content: 'React Basics' }],
  },
};

const SkillsAndLearningHub = () => {
  const [columns, setColumns] = useState(() => {
    try {
      const raw = localStorage.getItem('skillColumns');
      return raw ? JSON.parse(raw) : initialColumns;
    } catch (e) {
      return initialColumns;
    }
  });

  const [newItemText, setNewItemText] = useState('');
  const [newColumn, setNewColumn] = useState('to-learn');

  const onDragEnd = (result) => {
    const { source, destination } = result;
    if (!destination) return;

    if (source.droppableId === destination.droppableId) {
      const column = columns[source.droppableId];
      const copiedItems = [...column.items];
      const [removed] = copiedItems.splice(source.index, 1);
      copiedItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...column,
          items: copiedItems,
        },
      });
    } else {
      const sourceColumn = columns[source.droppableId];
      const destColumn = columns[destination.droppableId];
      const sourceItems = [...sourceColumn.items];
      const destItems = [...destColumn.items];
      const [removed] = sourceItems.splice(source.index, 1);
      destItems.splice(destination.index, 0, removed);
      setColumns({
        ...columns,
        [source.droppableId]: {
          ...sourceColumn,
          items: sourceItems,
        },
        [destination.droppableId]: {
          ...destColumn,
          items: destItems,
        },
      });
    }
  };

  React.useEffect(() => {
    try {
      localStorage.setItem('skillColumns', JSON.stringify(columns));
    } catch (e) {
      console.error('Failed to persist skill columns', e);
    }
  }, [columns]);

  const addItem = () => {
    if (!newItemText.trim()) return;
    setColumns((prev) => ({
      ...prev,
      [newColumn]: { ...prev[newColumn], items: [...prev[newColumn].items, { id: Date.now().toString(), content: newItemText }] },
    }));
    setNewItemText('');
  };

  return (
    <Paper sx={{ p: 2, height: '100%' }}>
      <Typography variant="h6">Skills & Learning Hub</Typography>
      <DragDropContext onDragEnd={onDragEnd}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          {Object.entries(columns).map(([columnId, column]) => (
            <Droppable droppableId={columnId} key={columnId}>
              {(provided) => (
                <Box
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  sx={{ width: '30%', p: 1, bgcolor: 'grey.200' }}
                >
                  <Typography variant="subtitle1">{column.name}</Typography>
                  {column.items.map((item, index) => (
                    <Draggable key={item.id} draggableId={item.id} index={index}>
                      {(provided) => (
                        <Paper
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          sx={{ p: 1, mb: 1 }}
                        >
                          {item.content}
                        </Paper>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </Box>
              )}
            </Droppable>
          ))}
        </Box>
      </DragDropContext>
    </Paper>
  );
};

export default SkillsAndLearningHub;
