import { Box } from '@mui/material'


import { TaskStatus } from '../types';
import { getStatusColor } from '../utilities/Utils';

const StatusDot = ({ status }: { status: TaskStatus }) => {
  
  return (
    <Box
      sx={{
        width: 10,
        height: 10,
        marginRight: 1,
        borderRadius: '50%',
        backgroundColor: getStatusColor(status),
      }}
    />
  )
}

export default StatusDot;
