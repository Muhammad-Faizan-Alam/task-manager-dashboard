import axiosInstance from './axios';

export const taskAPI = {
  // Get tasks with filters
  getTasks: (params = {}) => {
    const { status, priority, sortByDueDate, page = 1, limit = 10 } = params;
    let url = '/tasks?';

    if (status) url += `status=${status}&`;
    if (priority) url += `priority=${priority}&`;
    if (sortByDueDate) url += `sortByDueDate=${sortByDueDate}&`;
    url += `page=${page}&limit=${limit}`;

    return axiosInstance.get(url);
  },

  // Create new task
  createTask: (taskData) => {
    return axiosInstance.post('/tasks', taskData);
  },

  // Update task status to complete
  completeTask: (taskId) => {
    return axiosInstance.put(`/tasks/${taskId}/complete`);
  },

  // Update task
  updateTask: (taskId, taskData) => {
    return axiosInstance.put(`/tasks/${taskId}`, taskData);
  },

  // Delete task
  deleteTask: (taskId) => {
    return axiosInstance.delete(`/tasks/${taskId}`);
  },

  // Get task by ID
  getTaskById: (taskId) => {
    return axiosInstance.get(`/tasks/${taskId}`);
  }
};
