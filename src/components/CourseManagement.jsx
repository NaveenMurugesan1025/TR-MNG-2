import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTrainingStore } from '../context/TrainingContext';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';
import { FormGroup, TextInput, MultiSelect } from './FormComponents';
import Button from './Button';

export const CourseManagement = () => {
  const { courses, subjects, addCourse, deleteCourse, getSubjectName } = useTrainingStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', subjectIds: [] });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [errors, setErrors] = useState({});

  const handleAddCourse = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Course name is required';
    }
    if (formData.subjectIds.length < 2) {
      newErrors.subjectIds = 'Select at least 2 subjects';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (addCourse(formData.name, formData.subjectIds)) {
      setFormData({ name: '', subjectIds: [] });
      setIsModalOpen(false);
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    if (deleteCourse(id)) {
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

  const handleSubjectSelection = (e) => {
    const selected = Array.from(e.target.selectedOptions, (option) => option.value);
    setFormData((prev) => ({ ...prev, subjectIds: selected }));
    if (errors.subjectIds) {
      setErrors((prev) => ({ ...prev, subjectIds: '' }));
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">🎓 Courses</h2>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <Plus size={20} /> Create Course
        </Button>
      </div>

      {/* Courses Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Course Name
              </th>
              <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">
                Subjects
              </th>
              <th className="px-6 py-3 text-right text-sm font-semibold text-gray-700">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {courses.length === 0 ? (
              <tr>
                <td colSpan="3" className="px-6 py-8 text-center text-gray-500">
                  No courses created yet. Start by creating a course!
                </td>
              </tr>
            ) : (
              courses.map((course) => (
                <tr key={course.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-6 py-4 font-medium text-gray-900">{course.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-2">
                      {course.subjectIds.map((subjectId) => (
                        <span
                          key={subjectId}
                          className="bg-blue-100 text-blue-800 text-xs px-3 py-1 rounded-full"
                        >
                          {getSubjectName(subjectId)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button
                      onClick={() => setDeleteConfirm(course.id)}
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

      {/* Create Course Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Create New Course"
        onClose={() => {
          setIsModalOpen(false);
          setFormData({ name: '', subjectIds: [] });
          setErrors({});
        }}
        size="lg"
      >
        <FormGroup label="Course Name" required error={errors.name}>
          <TextInput
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter course name"
            error={!!errors.name}
            autoFocus
          />
        </FormGroup>

        <FormGroup label="Select Subjects" required error={errors.subjectIds} helpText="Hold Ctrl/Cmd to select multiple">
          <MultiSelect
            value={formData.subjectIds}
            onChange={handleSubjectSelection}
            error={!!errors.subjectIds}
            size="5"
          >
            {subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name}
              </option>
            ))}
          </MultiSelect>
          {formData.subjectIds.length > 0 && (
            <p className="mt-2 text-sm text-gray-600">
              Selected {formData.subjectIds.length} subject{formData.subjectIds.length !== 1 ? 's' : ''}
            </p>
          )}
        </FormGroup>

        <div className="flex gap-3">
          <Button
            onClick={() => {
              setIsModalOpen(false);
              setFormData({ name: '', subjectIds: [] });
              setErrors({});
            }}
            variant="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddCourse}
            variant="primary"
            className="flex-1"
          >
            Create Course
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Course?"
        message="Are you sure you want to delete this course? This action cannot be undone."
        isDangerous
        onConfirm={() => handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
};

export default CourseManagement;
