import React from 'react';
import { useTrainingStore } from '../context/TrainingContext';
import { BarChart3, BookOpen, Layers, Users } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, color }) => {
  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    green: 'bg-green-50 text-green-600 border-green-200',
    purple: 'bg-purple-50 text-purple-600 border-purple-200',
    orange: 'bg-orange-50 text-orange-600 border-orange-200',
  };

  return (
    <div
      className={`border rounded-lg p-6 ${colorClasses[color]} hover:shadow-lg transition`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium opacity-75">{label}</p>
          <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <Icon size={40} className="opacity-20" />
      </div>
    </div>
  );
};

export const Dashboard = () => {
  const { subjects, courses, batches, students } = useTrainingStore();

  const stats = [
    {
      label: 'Total Subjects',
      value: subjects.length,
      icon: BookOpen,
      color: 'blue',
    },
    {
      label: 'Total Courses',
      value: courses.length,
      icon: Layers,
      color: 'purple',
    },
    {
      label: 'Total Batches',
      value: batches.length,
      icon: BarChart3,
      color: 'orange',
    },
    {
      label: 'Total Students',
      value: students.length,
      icon: Users,
      color: 'green',
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">
          Overview of your training management system
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>

      {/* Quick Overview */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">System Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Course Distribution */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Courses & Subjects</h3>
            {courses.length === 0 ? (
              <p className="text-gray-500 text-sm">No courses created yet</p>
            ) : (
              <div className="space-y-2">
                {courses.slice(0, 5).map((course) => (
                  <div
                    key={course.id}
                    className="flex justify-between items-center p-2 bg-gray-50 rounded"
                  >
                    <span className="text-sm font-medium text-gray-700">
                      {course.name}
                    </span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {course.subjectIds.length} subjects
                    </span>
                  </div>
                ))}
                {courses.length > 5 && (
                  <p className="text-sm text-gray-500">
                    +{courses.length - 5} more courses
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Batch Distribution */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-4">Batch Schedule</h3>
            {batches.length === 0 ? (
              <p className="text-gray-500 text-sm">No batches created yet</p>
            ) : (
              <div className="space-y-2">
                {batches.slice(0, 5).map((batch) => (
                  <div
                    key={batch.id}
                    className="flex justify-between items-center p-2 bg-gray-50 rounded"
                  >
                    <span className="text-sm font-medium text-gray-700">
                      {batch.name}
                    </span>
                    <span className="text-xs text-gray-600">
                      {batch.startTime} - {batch.endTime}
                    </span>
                  </div>
                ))}
                {batches.length > 5 && (
                  <p className="text-sm text-gray-500">
                    +{batches.length - 5} more batches
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
