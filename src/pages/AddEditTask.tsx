
import { Box, Button, TextField, Stack, MenuItem, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Task, TaskStatus } from '../types'
import { loadTasks, saveTasks } from '../storage'
import ArrowCircleLeftIcon from '@mui/icons-material/ArrowCircleLeft';
import StatusDot from '../components/StatusDot'

export default function AddEditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('pending');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      const task = loadTasks().find(t => t.id === Number(id))
      if (task) {
        setTitle(task.title);
        setDescription(task.description);
        setStatus(task.status);
      }
    }
  }, [id])

  const validate = () => {
      let isValid = true;
      setErrors({}); 
      if (!title.trim()) {
        isValid = false;
        setErrors(err => ({ ...err, title: "Title required" }));
      }

      if (!description.trim()) {
        isValid = false;
        setErrors(err => ({ ...err, description: "Description required" }));
      }
      return isValid;
  };


  const save = () => {
    if(!validate()) return;    

    const tasks = loadTasks();
    if (id) {
      saveTasks(tasks.map(t =>
        t.id === Number(id) ? { ...t, title, description, status } : t
      ))
    } else {
      saveTasks([...tasks, { id: Date.now(), title, description, status }])
    }
    navigate('/')
  }

  return (
    <Stack spacing={2} maxWidth={400}>
      <Box sx={{ display: "flex", justifyContent: "flex-start" ,mb:2}}>
        <Button variant="outlined" color="warning" startIcon={<ArrowCircleLeftIcon />} onClick={() => navigate(`/`)}>Back</Button>
      </Box>
      

      <Typography variant="h6">
            Add/ Edit Task
      </Typography>
      <TextField label="Task Title" value={title} onChange={e => setTitle(e.target.value)} 
         error={!!errors?.title}
        helperText={errors?.title}
    />
      

      <TextField label="Task Description" value={description} onChange={e => setDescription(e.target.value)}
        error={!!errors?.description}
        helperText={errors?.description}
      />

      <TextField select label="Status" value={status} onChange={e => setStatus(e.target.value as TaskStatus)}>
        <MenuItem value="pending">
                    <StatusDot status="pending" />Pending
        </MenuItem>
        <MenuItem value="processing"><StatusDot status="processing" />Processing</MenuItem>
        <MenuItem value="done"><StatusDot status="done" />Done</MenuItem>
      </TextField>

      <Stack direction="row" spacing={2}>
        <Button variant="outlined" fullWidth  onClick={()=>navigate('/')}>Cancel</Button>
        <Button variant="contained" fullWidth onClick={save}>Save</Button>
      </Stack>
    </Stack>
  )
}
