import { useEffect, useMemo, useState } from 'react'
import { Task } from '../types'
import { loadTasks, saveTasks } from '../storage'
import {
  List, ListItem, IconButton,
   Stack, TextField, Box, Typography,
  Accordion, AccordionSummary, AccordionDetails,
  Button
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import { Delete, Edit } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import { getStatusColor } from '../utilities/Utils'


export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [search, setSearch] = useState('')
  
  const navigate = useNavigate()

  useEffect(() => setTasks(loadTasks()), [])

  const deleteTask = (id: number) => {
    const updated = tasks.filter(t => t.id !== id)
    setTasks(updated)
    saveTasks(updated)
  }

  // Filter + Sort logic
  const STATUS_ORDER: Array<'pending' | 'processing' | 'done'> = [
    'pending',
    'processing',
    'done',
  ]

  const filteredTasks = useMemo(() => {
    return tasks.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [tasks, search])

  const groupedTasks = useMemo(() => {
    return STATUS_ORDER.reduce((acc, status) => {
      acc[status] = filteredTasks.filter(t => t.status === status)
      return acc
    }, {} as Record<string, Task[]>)
  }, [filteredTasks])


   return (
      <Box>

        <Box sx={{ display: "flex", justifyContent: "flex-end" ,mb:2}}>
          <Button variant="contained" onClick={() => navigate(`/add`)}>Add Task</Button>
        </Box>

        {/*  Search */}
        <TextField
          fullWidth
          size="small"
          label="Search tasks"
          value={search}
          onChange={e => setSearch(e.target.value)}
          sx={{ mb: 2 }}
        />

        {/*  Accordions */}
        {STATUS_ORDER.map(status => (
          <Accordion key={status} defaultExpanded={status === 'pending'}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} sx={{ backgroundColor:'#EDF2FA'}} >
              <Stack direction="row" spacing={1} alignItems="center" >
                  {`${status.toUpperCase()} (${groupedTasks[status].length})`}
              </Stack>
            </AccordionSummary>

            <AccordionDetails>
              <List>
                {groupedTasks[status].map(task => (
                  <ListItem
                    key={task.id}
                    alignItems="flex-start"
                    sx={{ py: 1.5 }}
                  >
                    <Stack direction="row" width="100%" spacing={2}>
                      {/* LEFT: Title + Description */}
                      <Box flex={1}>
                        <Stack direction="row" alignItems="center" spacing={1}>
                                <Typography
                                  variant="subtitle1"
                                  sx={{
                                    textDecoration:
                                      task.status === 'done' ? 'line-through' : 'none',
                                  }}
                                >
                                  {task.title}
                                </Typography>
                              </Stack>

                              <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                  textDecoration:
                                    task.status === 'done' ? 'line-through' : 'none',
                                }}
                              >
                                {task.description}
                              </Typography>
                            </Box>

                            {/* RIGHT: Status + Actions */}
                            <Stack
                              direction="row"
                              spacing={1.5}
                              alignItems="center"
                            >
                              {/* STATUS DOT + TEXT */}
                              <Stack direction="row" spacing={0.5} alignItems="center">
                                <Box
                                  sx={{
                                    width: 8,
                                    height: 8,
                                    borderRadius: '50%',
                                    backgroundColor: getStatusColor(task.status)
                                  }}
                                />
                                <Typography variant="caption">
                                  {task.status}
                                </Typography>
                              </Stack>

                              {/* ACTIONS */}
                              <IconButton
                                size="small"
                                onClick={() => navigate(`/edit/${task.id}`)}
                              >
                                <Edit fontSize="small" />
                              </IconButton>

                              <IconButton
                                size="small"
                                onClick={() => deleteTask(task.id)}
                              >
                                <Delete fontSize="small" />
                              </IconButton>
                            </Stack>
                          </Stack>
                        </ListItem>

                ))}

                {groupedTasks[status].length === 0 && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    align="center"
                    sx={{ py: 1 }}
                  >
                    No {status} tasks
                  </Typography>
                )}
              </List>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    )


}

