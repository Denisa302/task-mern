import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import TaskList from './TaskList';
import * as taskApi from '../store/apis/taskApi';

vi.mock('../store/apis/taskApi', () => ({
  useGetTasksQuery: vi.fn(),
  useDeleteTaskMutation: vi.fn(() => [vi.fn(), { isLoading: false }]),
  useUpdateTaskMutation: vi.fn(() => [vi.fn(), { isLoading: false }]),
}));

describe('TaskList component', () => {
  it('shfaq Spinner kur po ngarkon', () => {
    taskApi.useGetTasksQuery.mockReturnValue({ data: [], isLoading: true, isError: false });
    const { container } = render(<TaskList />);
    expect(container.querySelector('.loadingSpinnerContainer')).toBeInTheDocument();
  });

  it('shfaq "No tasks yet." kur lista është bosh', () => {
    taskApi.useGetTasksQuery.mockReturnValue({ data: [], isLoading: false, isError: false });
    render(<TaskList />);
    expect(screen.getByText('No tasks yet.')).toBeInTheDocument();
  });

  it('shfaq task-et kur ka të dhëna', () => {
    taskApi.useGetTasksQuery.mockReturnValue({
      data: [
        { _id: '1', text: 'Task 1', completed: false, createdAt: new Date().toISOString() },
        { _id: '2', text: 'Task 2', completed: true, createdAt: new Date().toISOString() },
      ],
      isLoading: false,
      isError: false,
    });
    render(<TaskList />);
    expect(screen.getByText('Task 1')).toBeInTheDocument();
    expect(screen.getByText('Task 2')).toBeInTheDocument();
  });
});