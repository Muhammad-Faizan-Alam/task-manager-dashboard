"use client";
import { useParams, useRouter } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';
import Image from 'next/image';
import TaskModel from '@/components/TaskModel';

const TaskDetail = () => {
  const params = useParams();
  const router = useRouter();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchTaskDetails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.get(`/tasks/${params.id}`);
      setTask(response.data.data);
    } catch (err) {
      setError("Failed to load task details");
    } finally {
      setLoading(false);
    }
  }, [params.id]);

  useEffect(() => {
    fetchTaskDetails();
  }, [fetchTaskDetails]);

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await axiosInstance.delete(`/tasks/${params.id}`);
      setShowDeleteConfirm(false);
      toast.success('Task deleted successfully!');
      router.push('/tasks');
    } catch (err) {
      console.error("Error deleting task:", err);
      toast.error("Failed to delete task. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditTask = (updatedTask) => {
    setTask(updatedTask.data);
    setIsEditModalOpen(false);
  };

  if (loading) return <div className="p-10 text-center">Loading...</div>;
  if (error || !task) return <div className="p-10 text-center text-red-500">{error}</div>;

  return (
    <>
      <div className="min-h-screen w-full bg-[#F3F7F9] p-4 md:p-8 flex justify-center font-sans">
        {/* Main Container */}
        <div className="w-full bg-white rounded-3xl shadow-sm overflow-hidden relative border border-gray-100">

          {/* Header Section */}
          <div className="p-6 md:p-8">
            <div className="flex justify-between items-start mb-6">
              <div className="flex gap-4">
                {/* Task Image */}
                <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 flex-shrink-0 shadow-sm">
                  {task.uploadTaskImage &&
                    <img
                      src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${task?.uploadTaskImage}`}
                      alt="Task"
                    />
                  }
                </div>

                {/* Title and Meta */}
                <div>
                  <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                    {task.title || 'no title provided'}
                  </h1>
                  <div className="mt-2 space-y-1">
                    <p className="text-sm text-gray-500">
                      Priority: <span className="text-blue-400 font-medium">{task.priority || 'Moderate'}</span>
                    </p>
                    <p className="text-sm text-gray-500">
                      Status: <span className="text-red-500 font-medium">{task.status || 'Not Started'}</span>
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Created on: {new Date(task.createdAt).toLocaleDateString('en-GB') || '20/06/2023'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Go Back Link */}
              <button
                onClick={() => router.back()}
                className="text-gray-900 font-bold text-sm underline decoration-2 underline-offset-4 hover:text-gray-600 transition-colors"
              >
                Go Back
              </button>
            </div>

            {/* Description / Content Section */}
            <div className="mt-8 text-gray-600 space-y-6">
              <p className="text-[15px] leading-relaxed">
                {task.description || "No description provided for this task."}
              </p>
            </div>
          </div>

          {/* Footer Action Icons */}
          <div className="flex justify-end gap-3 p-6 md:p-8 mt-auto">
            <button
              onClick={() => setShowDeleteConfirm(true)}
              className="w-10 h-10 flex items-center justify-center bg-[#FF7E7E] rounded-lg text-white hover:bg-red-500 transition-colors"
            >
              <TrashIcon />
            </button>
            <button
              onClick={() => setIsEditModalOpen(true)}
              className="w-10 h-10 flex items-center justify-center bg-[#FF7E7E] rounded-lg text-white hover:bg-red-500 transition-colors"
            >
              <EditIcon />
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {isEditModalOpen && (
        <TaskModel
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onTaskAdded={handleEditTask}
          taskToEdit={task}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
            onClick={() => !isDeleting && setShowDeleteConfirm(false)}
          />

          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-md">
              <div className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  <ExclamationIcon />
                </div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Delete Task?</h2>
                <p className="text-gray-600 mb-8">Are you sure you want to delete this task? This action cannot be undone.</p>

                <div className="flex gap-4">
                  <button
                    onClick={() => setShowDeleteConfirm(false)}
                    disabled={isDeleting}
                    className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleDelete}
                    disabled={isDeleting}
                    className="flex-1 px-4 py-3 bg-[#FF6767] text-white rounded-lg hover:bg-red-600 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isDeleting ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Simple SVG Icons to match the UI
const TrashIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
);

const EditIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
);

const ExclamationIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line><circle cx="12" cy="12" r="10"></circle></svg>
);

export default TaskDetail;
