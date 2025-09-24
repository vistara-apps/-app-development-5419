import React from 'react';
import { TokenBalanceDisplay } from '../components/TokenBalanceDisplay';
import { CourseCard } from '../components/CourseCard';
import { CredentialBadge } from '../components/CredentialBadge';
import { BookOpen, Trophy, TrendingUp, Clock } from 'lucide-react';
import { mockUser, mockCourses, mockCredentials } from '../data/mockData';

interface DashboardProps {
  onPageChange: (page: string) => void;
}

export function Dashboard({ onPageChange }: DashboardProps) {
  const enrolledCourses = mockCourses.filter(course => 
    course.enrolledUsers.includes(mockUser.userId)
  );

  const recentCredentials = mockCredentials.slice(0, 2);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary to-accent text-white rounded-lg p-6 md:p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
          <div className="mb-4 md:mb-0">
            <h1 className="text-2xl md:text-3xl font-bold mb-2">
              Welcome back, {mockUser.username}!
            </h1>
            <p className="text-lg opacity-90">
              Continue your learning journey and earn more credentials
            </p>
          </div>
          <TokenBalanceDisplay balance={mockUser.tokenBalance} />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <BookOpen className="w-8 h-8 text-primary mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{enrolledCourses.length}</p>
              <p className="text-sm text-textSecondary">Active Courses</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <Trophy className="w-8 h-8 text-accent mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">{mockCredentials.length}</p>
              <p className="text-sm text-textSecondary">Credentials Earned</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-green-500 mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">87%</p>
              <p className="text-sm text-textSecondary">Avg. Score</p>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-lg shadow-card p-6">
          <div className="flex items-center">
            <Clock className="w-8 h-8 text-purple-500 mr-3" />
            <div>
              <p className="text-2xl font-bold text-textPrimary">24h</p>
              <p className="text-sm text-textSecondary">Learning Time</p>
            </div>
          </div>
        </div>
      </div>

      {/* Continue Learning */}
      {enrolledCourses.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-textPrimary">Continue Learning</h2>
            <button 
              onClick={() => onPageChange('courses')}
              className="text-primary hover:text-blue-600 font-medium"
            >
              View all courses →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {enrolledCourses.map(course => (
              <CourseCard
                key={course.courseId}
                course={course}
                variant="compact"
                isEnrolled={true}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recent Credentials */}
      {recentCredentials.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-semibold text-textPrimary">Recent Achievements</h2>
            <button 
              onClick={() => onPageChange('credentials')}
              className="text-primary hover:text-blue-600 font-medium"
            >
              View all credentials →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recentCredentials.map(credential => (
              <CredentialBadge
                key={credential.credentialId}
                credential={credential}
                variant="small"
              />
            ))}
          </div>
        </section>
      )}

      {/* Quick Actions */}
      <section>
        <h2 className="text-2xl font-semibold text-textPrimary mb-6">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button 
            onClick={() => onPageChange('courses')}
            className="p-6 bg-surface rounded-lg shadow-card hover:shadow-lg transition-shadow text-left"
          >
            <BookOpen className="w-8 h-8 text-primary mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Explore Courses</h3>
            <p className="text-sm text-textSecondary">Discover new learning opportunities</p>
          </button>

          <button 
            onClick={() => onPageChange('create')}
            className="p-6 bg-surface rounded-lg shadow-card hover:shadow-lg transition-shadow text-left"
          >
            <Trophy className="w-8 h-8 text-accent mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">Create Course</h3>
            <p className="text-sm text-textSecondary">Share your knowledge with others</p>
          </button>

          <button 
            onClick={() => onPageChange('credentials')}
            className="p-6 bg-surface rounded-lg shadow-card hover:shadow-lg transition-shadow text-left"
          >
            <TrendingUp className="w-8 h-8 text-green-500 mb-3" />
            <h3 className="font-semibold text-textPrimary mb-2">View Progress</h3>
            <p className="text-sm text-textSecondary">Track your learning achievements</p>
          </button>
        </div>
      </section>
    </div>
  );
}