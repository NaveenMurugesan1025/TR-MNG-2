import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTrainingStore } from '../context/TrainingContext';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';
import { FormGroup, TextInput, Select } from './FormComponents';
import Button from './Button';

export const BatchManagement = () => {
  const { batches, courses, addBatch, deleteBatch, getCourseName } = useTrainingStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    courseId: '',
    startTime: '',
    endTime: '',
  });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [errors, setErrors] = useState({});

  const handleAddBatch = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Batch name is required';
    }
    if (!formData.courseId) {
      newErrors.courseId = 'Course selection is required';
    }
    if (!formData.startTime) {
      newErrors.startTime = 'Start time is required';
    }
    if (!formData.endTime) {
      newErrors.endTime = 'End time is required';
    }
    if (formData.startTime && formData.endTime && formData.startTime >= formData.endTime) {
      newErrors.endTime = 'End time must be after start time';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (
      addBatch(
        formData.name,
        formData.courseId,
        formData.startTime,
        formData.endTime
      )
    ) {
      setFormData({ name: '', courseId: '', startTime: '', endTime: '' });
      setIsModalOpen(false);
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    if (deleteBatch(id)) {
      setDeleteConfirm(null);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const getFormattedTime = (timeStr) => {
    if (!timeStr) return '';
    const [hours, minutes] = timeStr.split(':');
    return `${hours}:${minutes}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">⏱️ Batches</h2>
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="primary"
          disabled={courses.length === 0}
          title={courses.length === 0 ? 'Create a course first' : ''}
        >
          <Plus size={20} /> Create Batch
        </Button>
      </div>

      {courses.length === 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800">
            Create a course first before adding batches.
          </p>
        </div>
      )}

      {/* Batches Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Batch Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Course
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Time Slot
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {batches.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  No batches created yet.
                </td>
              </tr>
            ) : (
              batches.map((batch) => (
                <tr key={batch.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{batch.name}</td>
                  <td className="px-6 py-4 text-gray-600">{getCourseName(batch.courseId)}</td>
                  <td className="px-6 py-4 text-gray-600">
                    {getFormattedTime(batch.startTime)} - {getFormattedTime(batch.endTime)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setDeleteConfirm(batch.id)}
                      className="text-red-600 hover:text-red-800 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Create Batch Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Create New Batch"
        onClose={() => {
          setIsModalOpen(false);
          setFormData({ name: '', courseId: '', startTime: '', endTime: '' });
          setErrors({});
        }}
        size="lg"
      >
        <FormGroup label="Batch Name" required error={errors.name}>
          <TextInput
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="e.g., Batch A - 2024"
            error={!!errors.name}
            autoFocus
          />
        </FormGroup>

        <FormGroup label="Course" required error={errors.courseId}>
          <Select
            name="courseId"
            value={formData.courseId}
            onChange={handleInputChange}
            error={!!errors.courseId}
          >
            <option value="">-- Select a Course --</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.name}
              </option>
            ))}
          </Select>
        </FormGroup>

        <div className="grid grid-cols-2 gap-4">
          <FormGroup label="Start Time" required error={errors.startTime}>
            <TextInput
              type="time"
              name="startTime"
              value={formData.startTime}
              onChange={handleInputChange}
              error={!!errors.startTime}
            />
          </FormGroup>

          <FormGroup label="End Time" required error={errors.endTime}>
            <TextInput
              type="time"
              name="endTime"
              value={formData.endTime}
              onChange={handleInputChange}
              error={!!errors.endTime}
            />
          </FormGroup>
        </div>

        <div className="flex gap-3">
          <Button
            onClick={() => {
              setIsModalOpen(false);
              setFormData({ name: '', courseId: '', startTime: '', endTime: '' });
              setErrors({});
            }}
            variant="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddBatch}
            variant="primary"
            className="flex-1"
          >
            Create Batch
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Batch?"
        message="Are you sure you want to delete this batch? This action cannot be undone."
        isDangerous
        onConfirm={() => handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
};

export default BatchManagement;
