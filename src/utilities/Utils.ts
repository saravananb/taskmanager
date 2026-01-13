import { TaskStatus } from "../types";



export const getStatusColor = (status: TaskStatus) => {
  switch (status) {
    case 'pending':
      return '#fbc02d';
    case 'processing':
      return '#1976d2';
    case 'done':
      return '#2e7d32';
    default:
      return '#9e9e9e';
  }
};
