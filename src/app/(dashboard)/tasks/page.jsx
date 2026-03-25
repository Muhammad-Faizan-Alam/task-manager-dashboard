"use client";
import { useEffect, useState } from 'react';
import axiosInstance from '@/lib/axios';
import TaskCard from '@/components/TaskCard';
import AddTaskModal from '@/components/TaskModel';

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const response = await axiosInstance.get('/tasks');
      console.log('Fetched tasks:', response.data);
      setTasks(response.data.data || []);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  const handleTaskAdded = (newTask) => {
    setTasks(prevTasks => [newTask, ...prevTasks]);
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

  return (
    <>
      <div className="flex bg-[#F3F7F9] w-full p-8 rounded-3xl">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 w-[100%]">
          <div className='flex items-center justify-between mb-6'>
            <h2 className="text-xl font-bold text-gray-800 border-b-2 border-[#FF6767] inline-block pb-1">
              My Tasks
            </h2>
            <button
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-[#FF6767] text-white rounded-md hover:bg-[#ff5555] transition-colors duration-200 flex items-center gap-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Task
            </button>
          </div>

          <div className="w-full">
            {tasks.length > 0 ? (
              tasks.map(task => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onTaskUpdate={handleTaskUpdate}
                />
              ))
            ) : (
              <p className="text-gray-400 italic text-center py-8">No tasks found. Click "Add Task" to create your first task!</p>
            )}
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
