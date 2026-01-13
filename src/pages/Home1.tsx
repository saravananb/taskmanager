import { useEffect, useMemo, useState } from 'react'
import { Task } from '../types'
import { loadTasks, saveTasks } from '../storage'
import {
  List, ListItem, ListItemText, IconButton,
  Chip, Stack, TextField, Box, Typography,
  Button
} from '@mui/material'
import { Delete, Edit } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { getStatusColor } from '../utilities/Utils'



export default function Home1() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] =
    useState<'all' | 'pending' | 'processing' | 'done'>('all')

  const navigate = useNavigate()

  useEffect(() => setTasks(loadTasks()), [])

  const toggleStatus = (id: number) => {
    const updated = tasks.map(t =>
      t.id === id
        ? { ...t, status: t.status === 'processing' ? 'done' : 'processing' }
        : t
    )
    setTasks(updated)
    saveTasks(updated)
  }

  const deleteTask = (id: number) => {
    const updated = tasks.filter(t => t.id !== id)
    setTasks(updated)
    saveTasks(updated)
  }

  // Filter + Sort logic
  const filteredTasks = useMemo(() => {
    return tasks
      .filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase())
      )
      .filter(t =>
        statusFilter === 'all' ? true : t.status === statusFilter
      )
      .sort((a, b) => {
        const order = { pending: 1, processing: 2, done: 3 }
        return order[a.status] - order[b.status]
      })
  }, [tasks, search, statusFilter])

  //  Counts
  const counts = useMemo(() => ({
    pending: tasks.filter(t => t.status === 'pending').length,
    processing: tasks.filter(t => t.status === 'processing').length,
    done: tasks.filter(t => t.status === 'done').length,
  }), [tasks])

    return (
    <Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end" ,mb:2}}>
              <Button variant="contained" onClick={() => navigate(`/add`)}>Add Task</Button>
        </Box>

      {/* Search */}
      <TextField
        fullWidth
        size="small"
        label="Search tasks"
        value={search}
        onChange={e => setSearch(e.target.value)}
        sx={{ mb: 2 }}
      />

      {/*  Status Filters */}
      <Stack direction="row" spacing={1} sx={{ mb: 2 }}>
        <Chip
          label={`Pending (${counts.pending})`}
          color="warning"
          variant={statusFilter === 'pending' ? 'filled' : 'outlined'}
          onClick={() => setStatusFilter('pending')}
        />
        <Chip
          label={`Processing (${counts.processing})`}
          color="info"
          variant={statusFilter === 'processing' ? 'filled' : 'outlined'}
          onClick={() => setStatusFilter('processing')}
        />
        <Chip
          label={`Done (${counts.done})`}
          color="success"
          variant={statusFilter === 'done' ? 'filled' : 'outlined'}
          onClick={() => setStatusFilter('done')}
        />
        <Chip
          label="All"
          variant={statusFilter === 'all' ? 'filled' : 'outlined'}
          onClick={() => setStatusFilter('all')}
        />
      </Stack>

      {/*  Task List */}
      <List sx={{ border:`1px solid #CCC`}}>
        {filteredTasks.map(task => (
          <ListItem
            key={task.id}
            secondaryAction={
              <Stack direction="row" spacing={1}>
                <Chip
                  label={task.status.toUpperCase()}
                  size="small"
                  sx={{padding:2 , backgroundColor: getStatusColor(task.status)}}
                  onClick={() => toggleStatus(task.id)}
                />
                <IconButton onClick={() => navigate(`/edit/${task.id}`)}>
                  <Edit />
                </IconButton>
                <IconButton onClick={() => deleteTask(task.id)}>
                  <Delete />
                </IconButton>
              </Stack>
            }
          >
            <ListItemText
              primary={task.title}
              secondary={task.description}
              sx={{
                textDecoration: task.status === 'done' ? 'line-through' : 'none',
                borderBottom:`1px solid #CCC`,
                padding: 1,
              }}
            />
          </ListItem>
        ))}

        {filteredTasks.length === 0 && (
          <Typography align="center" color="secondary">
            No tasks found
          </Typography>
        )}
      </List>
    </Box>
  )
}

