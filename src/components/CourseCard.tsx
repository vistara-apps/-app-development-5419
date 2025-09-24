import React from 'react';
import { Clock, Users, Star, Coins } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  variant?: 'compact' | 'detailed';
  onEnroll?: (courseId: string) => void;
  isEnrolled?: boolean;
}

export function CourseCard({ 
  course, 
  variant = 'detailed', 
  onEnroll,
  isEnrolled = false 
}: CourseCardProps) {
  const isCompact = variant === 'compact';

  return (
    <div className="bg-surface rounded-lg shadow-card hover:shadow-lg transition-all duration-200 overflow-hidden">
      {/* Course Thumbnail */}
      <div className="relative">
        <img
          src={course.thumbnail || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=250&fit=crop&crop=center'}
          alt={course.title}
          className={`w-full object-cover ${isCompact ? 'h-32' : 'h-48'}`}
        />
        <div className="absolute top-3 right-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            course.level === 'Beginner' ? 'bg-green-100 text-green-800' :
            course.level === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {course.level}
          </span>
        </div>
      </div>

      {/* Course Content */}
      <div className={`p-${isCompact ? '4' : '6'}`}>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-textSecondary bg-gray-100 px-2 py-1 rounded">
            {course.category}
          </span>
          <div className="flex items-center text-accent">
            <Coins className="w-4 h-4 mr-1" />
            <span className="font-semibold">{course.tokenPrice} SKL</span>
          </div>
        </div>

        <h3 className={`font-semibold text-textPrimary mb-2 ${isCompact ? 'text-lg' : 'text-xl'}`}>
          {course.title}
        </h3>

        {!isCompact && (
          <p className="text-textSecondary text-sm mb-4 line-clamp-3">
            {course.description}
          </p>
        )}

        {/* Course Stats */}
        <div className="flex items-center justify-between text-sm text-textSecondary mb-4">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            <span>{course.estimatedTime}</span>
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            <span>{course.enrolledUsers.length} enrolled</span>
          </div>
          <div className="flex items-center">
            <Star className="w-4 h-4 mr-1 fill-current text-yellow-400" />
            <span>4.8</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onEnroll?.(course.courseId)}
          disabled={isEnrolled}
          className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
            isEnrolled
              ? 'bg-green-100 text-green-800 cursor-not-allowed'
              : 'bg-primary text-white hover:bg-blue-600'
          }`}
        >
          {isEnrolled ? 'Enrolled ✓' : 'Enroll Now'}
        </button>
      </div>
    </div>
  );
}