import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useTrainingStore } from '../context/TrainingContext';
import Modal from './Modal';
import ConfirmDialog from './ConfirmDialog';
import { FormGroup, TextInput } from './FormComponents';
import Button from './Button';

export const SubjectManagement = () => {
  const { subjects, addSubject, deleteSubject } = useTrainingStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '' });
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [errors, setErrors] = useState({});

  const handleAddSubject = () => {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = 'Subject name is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    if (addSubject(formData.name)) {
      setFormData({ name: '' });
      setIsModalOpen(false);
      setErrors({});
    }
  };

  const handleDelete = (id) => {
    if (deleteSubject(id)) {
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

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">📚 Subjects</h2>
        <Button onClick={() => setIsModalOpen(true)} variant="primary">
          <Plus size={20} /> Add Subject
        </Button>
      </div>

      {/* Subjects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            <p>No subjects added yet. Create your first subject!</p>
          </div>
        ) : (
          subjects.map((subject) => (
            <div
              key={subject.id}
              className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
            >
              <h3 className="font-semibold text-gray-900 mb-3">{subject.name}</h3>
              <button
                onClick={() => setDeleteConfirm(subject.id)}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <Trash2 size={18} /> Delete
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Subject Modal */}
      <Modal
        isOpen={isModalOpen}
        title="Add New Subject"
        onClose={() => {
          setIsModalOpen(false);
          setFormData({ name: '' });
          setErrors({});
        }}
      >
        <FormGroup label="Subject Name" required error={errors.name}>
          <TextInput
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Enter subject name"
            error={!!errors.name}
            autoFocus
          />
        </FormGroup>

        <div className="flex gap-3">
          <Button
            onClick={() => {
              setIsModalOpen(false);
              setFormData({ name: '' });
              setErrors({});
            }}
            variant="secondary"
            className="flex-1"
          >
            Cancel
          </Button>
          <Button
            onClick={handleAddSubject}
            variant="primary"
            className="flex-1"
          >
            Add Subject
          </Button>
        </div>
      </Modal>

      {/* Delete Confirmation */}
      <ConfirmDialog
        isOpen={!!deleteConfirm}
        title="Delete Subject?"
        message="Are you sure you want to delete this subject? This action cannot be undone."
        isDangerous
        onConfirm={() => handleDelete(deleteConfirm)}
        onCancel={() => setDeleteConfirm(null)}
      />
    </div>
  );
};

export default SubjectManagement;
