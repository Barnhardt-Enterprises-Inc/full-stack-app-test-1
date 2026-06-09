export type ColumnStatus = 'backlog' | 'in-process' | 'complete';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: ColumnStatus;
  createdAt: Date;
}

export const COLUMN_METADATA: Record<
  ColumnStatus,
  { label: string; style: { backgroundColor: string; color: string } }
> = {
  backlog: {
    label: 'Backlog',
    style: {
      backgroundColor: '#f3f4f6',
      color: '#374151',
    },
  },
  'in-process': {
    label: 'In Process',
    style: {
      backgroundColor: '#dbeafe',
      color: '#1e40af',
    },
  },
  complete: {
    label: 'Complete',
    style: {
      backgroundColor: '#d1fae5',
      color: '#065f46',
    },
  },
};
