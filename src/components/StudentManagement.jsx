import React, { useState, useMemo } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTrainingStore } from '../context/TrainingContext';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';
import { FormGroup, TextInput, Select } from './FormComponents';
import Button from './Button';

export const StudentManagement = () => {
  const {
    students,
    courses,
    batches,
    addStudent,
    deleteStudent,
    getCourseName,
    getBatchName,
    getBatchesForCourse,
  } = useTrainingStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    courseId: '',
    batchId: '',
  });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [errors, setErrors] = useState({});

  // Get batches for selected course
  const availableBatches = useMemo(() => {
    if (!formData.courseId) return [];
    return getBatchesForCourse(formData.courseId);
  }, [formData.courseId, getBatchesForCourse]);

  const handleAddStudent = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Student name is required';
    }
    if (!formData.courseId) {
      newErrors.courseId = 'Course selection is required';
    }
    if (!formData.batchId) {
      newErrors.batchId = 'Batch selection is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (addStudent(formData.name, formData.courseId, formData.batchId)) {
      setFormData({ name: '', courseId: '', batchId: '' });
      setIsModalOpen(false);
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    if (deleteStudent(id)) {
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

  const handleCourseChange = (e) => {
    const courseId = e.target.value;
    setFormData((prev) => ({
      ...prev,
      courseId,
      batchId: '', // Reset batch when course changes
    }));
    if (errors.courseId) {
      setErrors((prev) => ({ ...prev, courseId: '' }));
    }
  };

  const handleBatchChange = (e) => {
    const batchId = e.target.value;
    setFormData((prev) => ({ ...prev, batchId }));
    if (errors.batchId) {
      setErrors((prev) => ({ ...prev, batchId: '' }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">👥 Students</h2>
        <Button
          onClick={() => setIsModalOpen(true)}
          variant="primary"
          disabled={courses.length === 0 || batches.length === 0}
          title={
            courses.length === 0 || batches.length === 0
              ? 'Create a course and batch first'
              : ''
          }
        >
          <Plus size={20} /> Enroll Student
        </Button>
      </div>

      {(courses.length === 0 || batches.length === 0) && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-blue-800">
            Create a course and at least one batch before enrolling students.
          </p>
        </div>
      )}

      {/* Students Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Student Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Course
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Batch
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="px-6 py-8 text-center text-gray-500">
                  No students enrolled yet.
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {student.name}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {getCourseName(student.courseId)}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {getBatchName(student.batchId)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setDeleteConfirm(student.id)}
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

      {/* Enroll Student Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Enroll New Student"
        onClose={() => {
          setIsModalOpen(false);
          setFormData({ name: '', courseId: '', batchId: '' });
          setErrors({});
        }}
        size="lg"
      >
        <FormGroup label="Student Name" required error={errors.name}>
          <TextInput
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter student name"
            error={!!errors.name}
            autoFocus
          />
        </FormGroup>

        <FormGroup label="Course" required error={errors.courseId}>
          <Select
            name="courseId"
            value={formData.courseId}
            onChange={handleCourseChange}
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

        <FormGroup
          label="Batch"
          required
          error={errors.batchId}
          helpText={formData.courseId ? 'Select from available batches' : 'Choose a course first'}
        >
          <Select
            name="batchId"
            value={formData.batchId}
            onChange={handleBatchChange}
            error={!!errors.batchId}
            disabled={!formData.courseId || availableBatches.length === 0}
          >
            <option value="">
              {!formData.courseId
                ? '-- Select a Course First --'
                : availableBatches.length === 0
                  ? '-- No Batches Available --'
                  : '-- Select a Batch --'}
            </option>
            {availableBatches.map((batch) => (
              <option key={batch.id} value={batch.id}>
                {batch.name} ({batch.startTime} - {batch.endTime})
              </option>
            ))}
          </Select>
        </FormGroup>

        <div className="flex gap-3">
          <Button
            onClick={() => {
              setIsModalOpen(false);
              setFormData({ name: '', courseId: '', batchId: '' });
              setErrors({});
            }}
            variant="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddStudent}
            variant="primary"
            className="flex-1"
          >
            Enroll Student
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Remove Student?"
        message="Are you sure you want to remove this student from the enrollment? This action cannot be undone."
        isDangerous
        onConfirm={() => handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
};

export default StudentManagement;
