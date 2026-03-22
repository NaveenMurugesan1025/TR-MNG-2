import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

// Context for global state management
const TrainingContext = createContext();

export const useTrainingStore = () => {
  const context = useContext(TrainingContext);
  if (!context) {
    throw new Error('useTrainingStore must be used within TrainingProvider');
  }
  return context;
};

// Utility function to generate unique IDs
export const generateId = () => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

// Validation utilities
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

export const validateTimeRange = (startTime, endTime) => {
  const start = new Date(`2024-01-01 ${startTime}`);
  const end = new Date(`2024-01-01 ${endTime}`);
  return start < end;
};

// Data normalization
export const normalizeString = (str) => {
  return str.trim().toLowerCase();
};

export const TrainingProvider = ({ children }) => {
  // State management with localStorage persistence
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem('subjects');
    return saved ? JSON.parse(saved) : [];
  });

  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem('courses');
    return saved ? JSON.parse(saved) : [];
  });

  const [batches, setBatches] = useState(() => {
    const saved = localStorage.getItem('batches');
    return saved ? JSON.parse(saved) : [];
  });

  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem('students');
    return saved ? JSON.parse(saved) : [];
  });

  const [toasts, setToasts] = useState([]);

  // Persist data to localStorage
  useEffect(() => {
    localStorage.setItem('subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('courses', JSON.stringify(courses));
  }, [courses]);

  useEffect(() => {
    localStorage.setItem('batches', JSON.stringify(batches));
  }, [batches]);

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  // Toast notification handler
  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = generateId();
    const toast = { id, message, type };
    setToasts((prev) => [...prev, toast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // Subject operations
  const addSubject = useCallback(
    (name) => {
      const normalized = normalizeString(name);

      if (!normalized) {
        showToast('Subject name is required', 'error');
        return false;
      }

      if (subjects.some((s) => normalizeString(s.name) === normalized)) {
        showToast('Subject already exists (case-insensitive)', 'error');
        return false;
      }

      const newSubject = { id: generateId(), name: name.trim() };
      setSubjects((prev) => [...prev, newSubject]);
      showToast(`Subject "${newSubject.name}" added successfully`, 'success');
      return true;
    },
    [subjects, showToast]
  );

  const deleteSubject = useCallback(
    (subjectId) => {
      const subject = subjects.find((s) => s.id === subjectId);
      const isUsed = courses.some((c) =>
        c.subjectIds.includes(subjectId)
      );

      if (isUsed) {
        showToast(
          `Cannot delete "${subject.name}" - it is used in one or more courses`,
          'error'
        );
        return false;
      }

      setSubjects((prev) => prev.filter((s) => s.id !== subjectId));
      showToast(`Subject "${subject.name}" deleted successfully`, 'success');
      return true;
    },
    [subjects, courses, showToast]
  );

  // Course operations
  const addCourse = useCallback(
    (name, subjectIds) => {
      const normalized = normalizeString(name);

      if (!normalized) {
        showToast('Course name is required', 'error');
        return false;
      }

      if (courses.some((c) => normalizeString(c.name) === normalized)) {
        showToast('Course already exists (case-insensitive)', 'error');
        return false;
      }

      if (!subjectIds || subjectIds.length < 2) {
        showToast('Course must have at least 2 subjects', 'error');
        return false;
      }

      const newCourse = {
        id: generateId(),
        name: name.trim(),
        subjectIds,
        createdAt: new Date().toISOString(),
      };

      setCourses((prev) => [...prev, newCourse]);
      showToast(`Course "${newCourse.name}" created successfully`, 'success');
      return true;
    },
    [courses, showToast]
  );

  const deleteCourse = useCallback(
    (courseId) => {
      const course = courses.find((c) => c.id === courseId);
      const hasRelatedBatches = batches.some(
        (b) => b.courseId === courseId
      );

      if (hasRelatedBatches) {
        showToast(
          `Cannot delete "${course.name}" - it has related batches`,
          'error'
        );
        return false;
      }

      setCourses((prev) => prev.filter((c) => c.id !== courseId));
      showToast(`Course "${course.name}" deleted successfully`, 'success');
      return true;
    },
    [courses, batches, showToast]
  );

  // Batch operations
  const addBatch = useCallback(
    (name, courseId, startTime, endTime) => {
      const normalized = normalizeString(name);

      if (!normalized) {
        showToast('Batch name is required', 'error');
        return false;
      }

      if (!courseId) {
        showToast('Course selection is required', 'error');
        return false;
      }

      if (!startTime || !endTime) {
        showToast('Both start and end times are required', 'error');
        return false;
      }

      if (!validateTimeRange(startTime, endTime)) {
        showToast('Start time must be before end time', 'error');
        return false;
      }

      // Check for duplicate batch names under same course
      if (
        batches.some(
          (b) =>
            normalizeString(b.name) === normalized &&
            b.courseId === courseId
        )
      ) {
        showToast(
          'A batch with this name already exists for this course',
          'error'
        );
        return false;
      }

      const newBatch = {
        id: generateId(),
        name: name.trim(),
        courseId,
        startTime,
        endTime,
        createdAt: new Date().toISOString(),
      };

      setBatches((prev) => [...prev, newBatch]);
      showToast(`Batch "${newBatch.name}" created successfully`, 'success');
      return true;
    },
    [batches, showToast]
  );

  const deleteBatch = useCallback(
    (batchId) => {
      const batch = batches.find((b) => b.id === batchId);
      const hasStudents = students.some((s) => s.batchId === batchId);

      if (hasStudents) {
        showToast(
          `Cannot delete "${batch.name}" - it has enrolled students`,
          'error'
        );
        return false;
      }

      setBatches((prev) => prev.filter((b) => b.id !== batchId));
      showToast(`Batch "${batch.name}" deleted successfully`, 'success');
      return true;
    },
    [batches, students, showToast]
  );

  // Batch validation for course
  const getBatchesForCourse = useCallback((courseId) => {
    return batches.filter((b) => b.courseId === courseId);
  }, [batches]);

  // Student operations
  const addStudent = useCallback(
    (name, courseId, batchId) => {
      const normalized = normalizeString(name);

      if (!normalized) {
        showToast('Student name is required', 'error');
        return false;
      }

      if (!courseId) {
        showToast('Course selection is required', 'error');
        return false;
      }

      if (!batchId) {
        showToast('Batch selection is required', 'error');
        return false;
      }

      // Verify batch belongs to selected course
      const batch = batches.find((b) => b.id === batchId);
      if (!batch || batch.courseId !== courseId) {
        showToast('Selected batch does not belong to the selected course', 'error');
        return false;
      }

      // Check for time conflicts with other batches
      const selectedBatch = batch;
      const enrolledBatches = students
        .filter((s) => s.courseId === courseId && s.name !== normalized)
        .map((s) => batches.find((b) => b.id === s.batchId))
        .filter(Boolean);

      for (const existingBatch of enrolledBatches) {
        const overlap =
          (selectedBatch.startTime < existingBatch.endTime &&
            selectedBatch.endTime > existingBatch.startTime);

        if (overlap) {
          showToast(
            'Selected batch has time conflict with another batch for this student',
            'error'
          );
          return false;
        }
      }

      // Prevent duplicate student entries
      if (
        students.some(
          (s) =>
            normalizeString(s.name) === normalized &&
            s.courseId === courseId &&
            s.batchId === batchId
        )
      ) {
        showToast('This student is already enrolled in this batch', 'error');
        return false;
      }

      const newStudent = {
        id: generateId(),
        name: name.trim(),
        courseId,
        batchId,
        enrolledAt: new Date().toISOString(),
      };

      setStudents((prev) => [...prev, newStudent]);
      showToast(
        `Student "${newStudent.name}" enrolled successfully`,
        'success'
      );
      return true;
    },
    [students, batches, showToast]
  );

  const deleteStudent = useCallback(
    (studentId) => {
      const student = students.find((s) => s.id === studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
      showToast(`Student "${student.name}" removed successfully`, 'success');
      return true;
    },
    [students, showToast]
  );

  // Helper functions
  const getSubjectName = useCallback(
    (subjectId) => subjects.find((s) => s.id === subjectId)?.name || 'Unknown',
    [subjects]
  );

  const getCourseName = useCallback(
    (courseId) => courses.find((c) => c.id === courseId)?.name || 'Unknown',
    [courses]
  );

  const getBatchName = useCallback(
    (batchId) => batches.find((b) => b.id === batchId)?.name || 'Unknown',
    [batches]
  );

  const value = {
    subjects,
    courses,
    batches,
    students,
    addSubject,
    deleteSubject,
    addCourse,
    deleteCourse,
    addBatch,
    deleteBatch,
    addStudent,
    deleteStudent,
    getBatchesForCourse,
    getSubjectName,
    getCourseName,
    getBatchName,
    toasts,
    showToast,
    removeToast,
  };

  return (
    <TrainingContext.Provider value={value}>
      {children}
    </TrainingContext.Provider>
  );
};
