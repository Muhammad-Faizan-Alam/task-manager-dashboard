"use client";
import { useState, useRef, useEffect } from 'react';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';

const AddTaskModal = ({ isOpen, onClose, onTaskAdded, taskToEdit = null }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'Medium',
    status: 'Pending'
  });
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef(null);
  const isEditMode = !!taskToEdit;

  useEffect(() => {
    if (taskToEdit) {
      // Format date from ISO to YYYY-MM-DD for input
      const dateObj = new Date(taskToEdit.dueDate);
      const formattedDate = dateObj.toISOString().split('T')[0];

      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        dueDate: formattedDate || '',
        priority: taskToEdit.priority || 'Medium',
        status: taskToEdit.status || 'Pending'
      });

      if (taskToEdit.uploadTaskImage) {
        setImagePreview(`${process.env.NEXT_PUBLIC_API_BASE_URL}${taskToEdit.uploadTaskImage}`);
      }
    } else {
      setFormData({
        title: '',
        description: '',
        dueDate: '',
        priority: 'Medium',
        status: 'Pending'
      });
      setImagePreview(null);
    }
    setSelectedImage(null);
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePriorityChange = (priority) => {
    setFormData(prev => ({
      ...prev,
      priority
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const formatDateForAPI = (dateString) => {
    if (!dateString) return null;
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return null;
      return date.toISOString();
    } catch (error) {
      return null;
    }
  };

  const handleDelete = async () => {
    if (!isEditMode) return;

    const confirmDelete = window.confirm('Are you sure you want to delete this task? This action cannot be undone.');
    if (!confirmDelete) return;

    setLoading(true);
    try {
      await axiosInstance.delete(`/tasks/${taskToEdit._id}`);

      // Notify parent about deletion
      if (onTaskAdded) {
        onTaskAdded({ deleted: true, _id: taskToEdit._id });
      }

      // Close modal
      onClose();
    } catch (error) {
      console.error('Error deleting task:', error);
      toast.error(error.response?.data?.message || 'Failed to delete task. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.title.trim()) {
      toast.error('Please add a task title');
      return;
    }

    if (formData.title.length > 100) {
      toast.error('Title cannot be more than 100 characters');
      return;
    }

    if (!formData.description.trim()) {
      toast.error('Please add a description');
      return;
    }

    if (formData.description.length > 500) {
      toast.error('Description cannot be more than 500 characters');
      return;
    }

    if (!formData.dueDate) {
      toast.error('Please add a due date');
      return;
    }

    setLoading(true);

    try {
      // Create FormData for file upload
      const submitData = new FormData();
      submitData.append('title', formData.title.trim());
      submitData.append('description', formData.description.trim());
      submitData.append('priority', formData.priority);
      submitData.append('status', formData.status);

      // Handle date properly
      const formattedDate = formatDateForAPI(formData.dueDate);
      if (formattedDate) {
        submitData.append('dueDate', formattedDate);
      }

      if (selectedImage) {
        submitData.append('uploadTaskImage', selectedImage);
      }

      let response;
      if (isEditMode) {
        // Update existing task
        response = await axiosInstance.put(`/tasks/${taskToEdit._id}`, submitData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      } else {
        // Create new task
        response = await axiosInstance.post('/tasks', submitData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
      }

      if (response.data) {
        // Reset form
        setFormData({
          title: '',
          description: '',
          dueDate: '',
          priority: 'Medium',
          status: 'Pending'
        });
        setSelectedImage(null);
        setImagePreview(null);

        // Notify parent with the task data from response
        if (onTaskAdded) {
          const taskData = response.data.data || response.data;
          onTaskAdded(taskData);
        }

        toast.success(`Task ${isEditMode ? 'updated' : 'created'} successfully!`);
        // Close modal
        onClose();
      }
    } catch (error) {
      console.error('Error saving task:', error);
      toast.error(error.response?.data?.message || `Failed to ${isEditMode ? 'update' : 'create'} task. Please try again.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/70 bg-opacity-50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl">
          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-gray-800">{isEditMode ? 'Edit Task' : 'Add New Task'}</h2>
              {isEditMode && (
                <button
                  type="button"
                  onClick={onClose}
                  className="text-gray-900 font-bold text-sm underline decoration-2 underline-offset-4 hover:text-gray-600 transition-colors"
                >
                  Go Back
                </button>
              )}
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-2 gap-8">
              {/* Left Column - Form Fields */}
              <div>
                {/* Title */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Title
                  </label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Enter task title"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition"
                    maxLength={100}
                  />
                </div>

                {/* Date */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition"
                    required
                  />
                </div>

                {/* Priority */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    Priority
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="priority"
                        value="High"
                        checked={formData.priority === 'High'}
                        onChange={() => handlePriorityChange('High')}
                        className="w-4 h-4 text-red-500 focus:ring-red-500"
                      />
                      <span className="text-sm text-gray-700">Extreme</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="priority"
                        value="Medium"
                        checked={formData.priority === 'Medium'}
                        onChange={() => handlePriorityChange('Medium')}
                        className="w-4 h-4 text-orange-500 focus:ring-orange-500"
                      />
                      <span className="text-sm text-gray-700">Moderate</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="priority"
                        value="Low"
                        checked={formData.priority === 'Low'}
                        onChange={() => handlePriorityChange('Low')}
                        className="w-4 h-4 text-green-500 focus:ring-green-500"
                      />
                      <span className="text-sm text-gray-700">Low</span>
                    </label>
                  </div>
                </div>

                {/* Task Description */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Task Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Start writing here..."
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FF6767] focus:border-transparent outline-none transition resize-none"
                    maxLength={500}
                  />
                </div>
              </div>

              {/* Right Column - Upload Image */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload Image
                </label>
                <div
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  className={`relative border-2 border-dashed rounded-lg p-6 text-center transition h-64 flex flex-col items-center justify-center ${
                    dragActive
                      ? 'border-[#FF6767] bg-[#FFF5F5]'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  {imagePreview ? (
                    <div className="relative w-full h-full flex items-center justify-center">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="max-h-full max-w-full rounded-lg object-cover"
                      />
                      <button
                        type="button"
                        onClick={handleRemoveImage}
                        className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  ) : (
                    <>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                        id="image-upload"
                      />
                      <label
                        htmlFor="image-upload"
                        className="cursor-pointer w-full h-full flex flex-col items-center justify-center"
                      >
                        <svg className="h-12 w-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <p className="text-sm text-gray-500">
                          Drag&Drop files here
                        </p>
                        <button
                          type="button"
                          className="mt-2 px-4 py-2 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
                        >
                          Browse
                        </button>
                      </label>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Buttons - Below Form */}
            <div className="flex gap-4 mt-8">
              {isEditMode && (
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={loading}
                  className="px-6 py-3 bg-[#FF6767] text-white rounded-lg hover:bg-[#ff5555] transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Deleting...' : 'Delete'}
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="flex-1 py-3 bg-[#FF6767] text-white rounded-lg hover:bg-[#ff5555] transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (isEditMode ? 'Updating...' : 'Creating...') : (isEditMode ? 'Update' : 'Create')}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddTaskModal;
