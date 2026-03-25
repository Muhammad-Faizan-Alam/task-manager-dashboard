"use client";
import { useRouter } from 'next/navigation';
import axiosInstance from '@/lib/axios';
import { useState } from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

const TaskCard = ({ task, onTaskUpdate }) => {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(task.status);

  // Setup drag functionality
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task._id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };
  const handleStatusChange = async (newStatus) => {
    if (isUpdating) return;

    setIsUpdating(true);
    try {
      const response = await axiosInstance.put(`/tasks/${task._id}`, {
        status: newStatus
      });

      if (response.data) {
        setCurrentStatus(newStatus);
        // Call the callback to update the task in the parent component
        if (onTaskUpdate) {
          onTaskUpdate(task._id, newStatus);
        }
      }
    } catch (error) {
      console.error("Error updating task status:", error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCardClick = (e) => {
    // Don't navigate if clicking on buttons
    if (e.target.tagName === 'BUTTON' || e.target.closest('button')) {
      return;
    }
    router.push(`/tasks/${task._id}`);
  };

  // Determine button styling based on current status
  const getButtonStyle = (status) => {
    const baseStyle = "px-4 py-1.5 rounded-md text-xs font-semibold transition-all duration-200";
    if (currentStatus === status) {
      return `${baseStyle} bg-gray-400 text-white cursor-not-allowed`;
    }
    switch(status) {
      case 'Complete':
        return `${baseStyle} bg-[#4CAF50] text-white hover:bg-[#45a049]`;
      case 'Pending':
        return `${baseStyle} bg-[#FF9B9B] text-white hover:bg-[#ff8888]`;
      case 'In Progress':
        return `${baseStyle} bg-[#FF6767] text-white hover:bg-[#ff5555]`;
      default:
        return `${baseStyle} bg-gray-500 text-white hover:bg-gray-600`;
    }
  };

  // Get priority color
  const getPriorityColor = () => {
    switch(task.priority) {
      case 'Extreme':
        return 'text-red-500';
      case 'High':
        return 'text-orange-500';
      case 'Moderate':
        return 'text-blue-500';
      case 'Low':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  // Get status badge color
  const getStatusBadgeColor = () => {
    switch(currentStatus) {
      case 'Complete':
        return 'bg-green-100 text-green-700';
      case 'In Progress':
        return 'bg-blue-100 text-blue-700';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-gray-200 rounded-2xl mb-4 flex items-center shadow-sm hover:shadow-md transition-all duration-200 ${isDragging ? 'opacity-50 shadow-lg ring-2 ring-blue-400' : ''}`}
    >
      {/* Left: Content */}
      <div className="flex-1 p-4 cursor-pointer" onClick={handleCardClick}>
        <div className="flex items-center gap-3 mb-1">
          <div className={`w-3 h-3 rounded-full border-2 ${
            task.priority === 'Extreme' ? 'border-red-500' :
            task.priority === 'High' ? 'border-orange-500' :
            task.priority === 'Moderate' ? 'border-blue-500' : 'border-green-500'
          }`} />
          <h4 className="font-bold text-gray-800 text-lg hover:text-[#FF6767]">{task.title}</h4>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 hover:text-gray-600">{task.description || "No description provided"}</p>

        <div className="flex items-center gap-4 text-[10px] text-gray-400 mb-4">
          <span>Priority: <span className={`${getPriorityColor()} font-bold`}>{task.priority}</span></span>
          <span>Status:
            <span className={`ml-1 px-2 py-0.5 rounded-full text-xs font-medium ${getStatusBadgeColor()}`}>
              {currentStatus}
            </span>
          </span>
          <span>Created on: {new Date(task.createdAt).toLocaleDateString()}</span>
          {task.dueDate && (
            <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>
          )}
        </div>

        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => router.push(`/tasks/${task._id}`)}
            title="View task details"
            className="p-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-xs font-medium hidden sm:inline">View</span>
          </button>
          <button
            onClick={() => handleStatusChange('Complete')}
            disabled={isUpdating || currentStatus === 'Complete'}
            className={getButtonStyle('Complete')}
          >
            {isUpdating && currentStatus !== 'Complete' ? '...' : 'Complete'}
          </button>
          <button
            onClick={() => handleStatusChange('Pending')}
            disabled={isUpdating || currentStatus === 'Pending'}
            className={getButtonStyle('Pending')}
          >
            {isUpdating && currentStatus !== 'Pending' ? '...' : 'Pending'}
          </button>
          <button
            onClick={() => handleStatusChange('In Progress')}
            disabled={isUpdating || currentStatus === 'In Progress'}
            className={getButtonStyle('In Progress')}
          >
            {isUpdating && currentStatus !== 'In Progress' ? '...' : 'In Progress'}
          </button>
        </div>
      </div>

      {/* Middle: Task Image */}
      <div className="w-32 h-24 rounded-r-none rounded-xl overflow-hidden bg-gray-100 shrink-0">
        {task.uploadTaskImage ? (
          <img
            src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${task.uploadTaskImage}`}
            alt={task.title}
            className="w-full h-full object-contain"
            onError={(e) => {
              e.target.src = "/task-placeholder.png";
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}
      </div>

      {/* Right: Full-height Drag Handle Button */}
      <button
        {...attributes}
        {...listeners}
        title="Drag to reorder"
        className="w-10 shrink-0 rounded-l-none rounded-r-2xl border-l border-gray-200 text-black hover:bg-gray-50 hover:text-gray-600 transition-all duration-200 cursor-grab active:cursor-grabbing flex items-center justify-center"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M9 3h2v2H9V3zm0 4h2v2H9V7zm0 4h2v2H9v-2zm4-8h2v2h-2V3zm0 4h2v2h-2V7zm0 4h2v2h-2v-2zm4-8h2v2h-2V3zm0 4h2v2h-2V7zm0 4h2v2h-2v-2z"/>
        </svg>
      </button>
    </div>
  );
};

export default TaskCard;
