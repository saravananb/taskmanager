
export type TaskStatus = 'pending' | 'processing' | 'done'

export interface Task {
  id: number
  title: string
  description: string
  status: TaskStatus
}
