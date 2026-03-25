"use client";
import { useEffect, useState, useCallback } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import axiosInstance from '@/lib/axios';
import TaskCard from '@/components/TaskCard';
import AddTaskModal from '@/components/TaskModel';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [loading, setLoading] = useState(false);

  // Filter and Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [sortByDueDate, setSortByDueDate] = useState('');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);
  const [tasksPerPage, setTasksPerPage] = useState(5);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      distance: 8,
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();

      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim());
      }
      if (statusFilter) {
        params.append('status', statusFilter);
      }
      if (priorityFilter) {
        params.append('priority', priorityFilter);
      }
      if (sortByDueDate) {
        params.append('sortByDueDate', sortByDueDate);
      }
      params.append('page', currentPage);
      params.append('limit', tasksPerPage);

      const response = await axiosInstance.get(`/tasks?${params.toString()}`);
      console.log('Fetched tasks:', response.data);

      setTasks(response.data.data || []);

      // Get pagination info from the correct API structure
      const pagination = response.data.pagination || {};
      const total = pagination.total || 0;
      const pages = pagination.pages || 1;

      setTotalTasks(total);
      setTotalPages(pages);

      console.log('Total tasks:', total, 'Total pages:', pages, 'Current page:', currentPage);
    } catch (error) {
      console.error("Error fetching tasks:", error);
      setTasks([]);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, statusFilter, priorityFilter, sortByDueDate, currentPage, tasksPerPage]);

  useEffect(() => {
    // Reset to page 1 when filters change
    setCurrentPage(1);
  }, [searchQuery, statusFilter, priorityFilter, sortByDueDate, tasksPerPage]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleTaskAdded = (newTask) => {
    // Handle task deletion
    if (newTask.deleted) {
      setTasks(prevTasks => prevTasks.filter(task => task._id !== newTask._id));
      return;
    }

    // Handle new task creation
    if (newTask && newTask._id) {
      // Check if this is an edit (task already exists in list)
      const existingTaskIndex = tasks.findIndex(task => task._id === newTask._id);

      if (existingTaskIndex > -1) {
        // Update existing task
        setTasks(prevTasks => {
          const updatedTasks = [...prevTasks];
          updatedTasks[existingTaskIndex] = newTask;
          return updatedTasks;
        });
      } else {
        // Add new task to the beginning of the list
        setTasks(prevTasks => [newTask, ...prevTasks]);
      }
    }
  };

  const handleTaskUpdate = (taskId, newStatus) => {
    setTasks(prevTasks =>
      prevTasks.map(task =>
        task._id === taskId
          ? { ...task, status: newStatus }
          : task
      )
    );
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;

    if (!over || active.id === over.id) {
      return;
    }

    // Find the indices of the dragged and dropped items
    const oldIndex = tasks.findIndex((task) => task._id === active.id);
    const newIndex = tasks.findIndex((task) => task._id === over.id);

    // Reorder tasks locally
    const newTasks = arrayMove(tasks, oldIndex, newIndex);
    setTasks(newTasks);

    // Update positions in the database
    setIsUpdating(true);
    try {
      const positionsData = newTasks.map((task, index) => ({
        id: task._id,
        position: index,
      }));

      await axiosInstance.post('/tasks/reorder/positions', {
        tasks: positionsData,
      });

      console.log('Positions updated successfully');
    } catch (error) {
      console.error('Error updating positions:', error);
      // Revert on error
      fetchTasks();
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <div className="flex bg-[#F3F7F9] w-full p-4 md:p-8 rounded-none md:rounded-3xl min-h-screen">
        <div className="bg-white rounded-2xl md:rounded-3xl shadow-sm border border-gray-100 p-4 md:p-8 w-full">
          {/* Header */}
          <div className='flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 md:mb-6 gap-3'>
            <h2 className="text-lg md:text-xl font-bold text-gray-800 border-b-2 border-[#FF6767] inline-block pb-1">
              My Tasks
            </h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto px-3 md:px-4 py-2 bg-[#FF6767] text-white rounded-md hover:bg-[#ff5555] transition-colors duration-200 flex items-center justify-center gap-2 text-sm md:text-base"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Task
            </button>
          </div>

          {/* Search Bar */}
          <div className="mb-4 md:mb-6">
            <div className="relative">
              <svg className="absolute left-4 top-3 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search tasks by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition"
              />
            </div>
          </div>

          {/* Filters */}
          <div className="mb-4 md:mb-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 md:gap-4">
            {/* Status Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Status
              </label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition"
              >
                <option value="">All Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>

            {/* Priority Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Priority
              </label>
              <select
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                className="w-full px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition"
              >
                <option value="">All Priority</option>
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            {/* Sort by Due Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sort by Due Date
              </label>
              <select
                value={sortByDueDate}
                onChange={(e) => setSortByDueDate(e.target.value)}
                className="w-full px-3 md:px-4 py-2 text-sm md:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition"
              >
                <option value="">Default (By Position)</option>
                <option value="asc">Earliest First</option>
                <option value="desc">Latest First</option>
              </select>
            </div>
          </div>

          {/* Tasks Count */}
          <div className="mb-4 text-sm text-gray-600">
            Showing {tasks.length === 0 ? 0 : (currentPage - 1) * tasksPerPage + 1}-{Math.min(currentPage * tasksPerPage, totalTasks)} of {totalTasks} tasks
          </div>

          {/* Tasks List */}
          <div className="w-full">
            {loading ? (
              <p className="text-gray-400 italic text-center py-8">Loading tasks...</p>
            ) : tasks.length > 0 ? (
              <DndContext
                sensors={sensors}
                collisionDetection={closestCenter}
                onDragEnd={handleDragEnd}
              >
                <SortableContext
                  items={tasks.map((task) => task._id)}
                  strategy={verticalListSortingStrategy}
                >
                  {tasks.map(task => (
                    <TaskCard
                      key={task._id}
                      task={task}
                      onTaskUpdate={handleTaskUpdate}
                    />
                  ))}
                </SortableContext>
              </DndContext>
            ) : (
              <p className="text-gray-400 italic text-center py-8">No tasks found. Try adjusting your filters or click &quot;Add Task&quot; to create your first task!</p>
            )}
          </div>

          {/* Pagination */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              title="Previous page"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <span className="text-sm font-medium text-gray-600">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition"
              title="Next page"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <AddTaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTaskAdded={handleTaskAdded}
      />
    </>
  );
}
