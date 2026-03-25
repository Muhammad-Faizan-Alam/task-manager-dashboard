"use client";
import { useRouter } from 'next/navigation';
import axiosInstance from '@/lib/axios';
import { useState } from 'react';
import Image from 'next/image';

const TaskCard = ({ task, onTaskUpdate }) => {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(task.status);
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
      onClick={handleCardClick}
      className="bg-white border border-gray-200 rounded-2xl p-4 mb-4 flex justify-between items-start shadow-sm hover:shadow-md transition-shadow duration-200 cursor-pointer"
    >
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-1">
          <div className={`w-3 h-3 rounded-full border-2 ${
            task.priority === 'Extreme' ? 'border-red-500' :
            task.priority === 'High' ? 'border-orange-500' :
            task.priority === 'Moderate' ? 'border-blue-500' : 'border-green-500'
          }`} />
          <h4 className="font-bold text-gray-800 text-lg">{task.title}</h4>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{task.description || "No description provided"}</p>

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

      <div className="w-32 h-24 ml-4 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
        {task.uploadTaskImage ? (
          <img
            src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${task.uploadTaskImage}`}
            alt={task.title}
            // width={128}
            // height={128}
            className="w-full h-full object-cover"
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
    </div>
  );
};

export default TaskCard;
