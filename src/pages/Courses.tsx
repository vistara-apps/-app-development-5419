import React, { useState } from 'react';
import { CourseCard } from '../components/CourseCard';
import { AdaptiveQuestion } from '../components/AdaptiveQuestion';
import { Search, Filter, BookOpen, Play, CheckCircle } from 'lucide-react';
import { mockCourses, mockUser } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';

interface CoursesProps {
  onPageChange: (page: string) => void;
}

export function Courses({ onPageChange }: CoursesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);
  const [enrolledCourses, setEnrolledCourses] = useState<string[]>(
    mockCourses.filter(course => course.enrolledUsers.includes(mockUser.userId)).map(c => c.courseId)
  );
  const [currentModule, setCurrentModule] = useState(0);
  const [paid, setPaid] = useState(false);

  const { createSession } = usePaymentContext();

  const categories = ['All', 'Blockchain', 'Development', 'DeFi', 'NFTs'];

  const filteredCourses = mockCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEnroll = async (courseId: string) => {
    const course = mockCourses.find(c => c.courseId === courseId);
    if (!course) return;

    try {
      // Simulate payment for course enrollment
      await createSession(`$${(course.tokenPrice * 0.001).toFixed(3)}`);
      setPaid(true);
      setEnrolledCourses([...enrolledCourses, courseId]);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please connect your wallet and try again.');
    }
  };

  const handleAnswerQuestion = (questionId: string, answer: string | number, isCorrect: boolean) => {
    console.log('Answer submitted:', { questionId, answer, isCorrect });
    // In a real app, this would update the user's progress
  };

  const sampleQuestion = {
    id: 'q1',
    question: 'What is the main benefit of blockchain technology?',
    options: [
      'Decentralization and immutability',
      'Faster transactions than traditional databases',
      'Lower energy consumption',
      'Better user interfaces'
    ],
    correctAnswer: 'Decentralization and immutability',
    explanation: 'Blockchain\'s main benefits are decentralization (no single point of control) and immutability (records cannot be altered once confirmed).'
  };

  if (selectedCourse) {
    const course = mockCourses.find(c => c.courseId === selectedCourse);
    if (!course) return null;

    return (
      <div className="space-y-6">
        {/* Course Header */}
        <div className="bg-surface rounded-lg shadow-card p-6">
          <button
            onClick={() => setSelectedCourse(null)}
            className="text-primary hover:text-blue-600 mb-4"
          >
            ← Back to Courses
          </button>
          
          <div className="flex flex-col lg:flex-row gap-6">
            <img
              src={course.thumbnail}
              alt={course.title}
              className="w-full lg:w-80 h-48 object-cover rounded-lg"
            />
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-textPrimary mb-4">{course.title}</h1>
              <p className="text-textSecondary mb-4">{course.description}</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <span className="flex items-center">
                  <BookOpen className="w-4 h-4 mr-1" />
                  {course.modules.length} modules
                </span>
                <span className="flex items-center">
                  <Play className="w-4 h-4 mr-1" />
                  {course.estimatedTime}
                </span>
                <span className="flex items-center">
                  <CheckCircle className="w-4 h-4 mr-1" />
                  {course.level}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Course Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Modules List */}
          <div className="lg:col-span-1">
            <div className="bg-surface rounded-lg shadow-card p-6">
              <h3 className="font-semibold mb-4">Course Modules</h3>
              <div className="space-y-2">
                {course.modules.map((module, index) => (
                  <button
                    key={module.moduleId}
                    onClick={() => setCurrentModule(index)}
                    className={`w-full text-left p-3 rounded-lg transition-colors ${
                      currentModule === index
                        ? 'bg-primary text-white'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="font-medium">{module.title}</div>
                    <div className="text-sm opacity-75 capitalize">
                      {module.contentType}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Module Content */}
          <div className="lg:col-span-3">
            <div className="bg-surface rounded-lg shadow-card p-6">
              <h2 className="text-2xl font-semibold mb-6">
                {course.modules[currentModule]?.title}
              </h2>

              {course.modules[currentModule]?.contentType === 'video' && (
                <div className="bg-gray-100 rounded-lg p-8 text-center mb-6">
                  <Play className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <p className="text-textSecondary">Video content would be displayed here</p>
                  <p className="text-sm text-textSecondary mt-2">
                    Duration: {course.modules[currentModule]?.contentData?.duration}
                  </p>
                </div>
              )}

              {course.modules[currentModule]?.contentType === 'text' && (
                <div className="prose max-w-none mb-6">
                  <p className="text-textPrimary leading-relaxed">
                    This module covers the fundamental concepts of blockchain technology. 
                    You'll learn about distributed ledgers, cryptographic hashing, 
                    consensus mechanisms, and the key principles that make blockchain secure and decentralized.
                  </p>
                </div>
              )}

              {course.modules[currentModule]?.contentType === 'quiz' && (
                <AdaptiveQuestion
                  question={sampleQuestion}
                  variant="multipleChoice"
                  onAnswer={handleAnswerQuestion}
                />
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setCurrentModule(Math.max(0, currentModule - 1))}
                  disabled={currentModule === 0}
                  className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Previous Module
                </button>
                <button
                  onClick={() => setCurrentModule(Math.min(course.modules.length - 1, currentModule + 1))}
                  disabled={currentModule === course.modules.length - 1}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next Module
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Discover Courses</h1>
          <p className="text-textSecondary">Explore our curated collection of Web3 courses</p>
        </div>
        <button
          onClick={() => onPageChange('create')}
          className="btn-accent"
        >
          Create Course
        </button>
      </div>

      {/* Search and Filters */}
      <div className="bg-surface rounded-lg shadow-card p-6">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-5 h-5" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            />
          </div>
          
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-textSecondary" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCourses.map(course => (
          <div key={course.courseId} onClick={() => setSelectedCourse(course.courseId)}>
            <CourseCard
              course={course}
              variant="detailed"
              onEnroll={handleEnroll}
              isEnrolled={enrolledCourses.includes(course.courseId)}
            />
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-semibold text-textPrimary mb-2">No courses found</h3>
          <p className="text-textSecondary">Try adjusting your search or filters</p>
        </div>
      )}
    </div>
  );
}