import React, { useState } from 'react';
import { ContentEditor } from '../components/ContentEditor';
import { Save, Upload, Eye, Coins } from 'lucide-react';

interface CourseData {
  title: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  tokenPrice: number;
  estimatedTime: string;
  thumbnail?: string;
}

export function Create() {
  const [courseData, setCourseData] = useState<CourseData>({
    title: '',
    description: '',
    category: 'Blockchain',
    level: 'Beginner',
    tokenPrice: 50,
    estimatedTime: '',
  });

  const [content, setContent] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'info' | 'content' | 'preview'>('info');

  const categories = ['Blockchain', 'Development', 'DeFi', 'NFTs', 'Security'];

  const handleSaveCourse = () => {
    // In a real app, this would save to the backend and potentially mint as NFT
    console.log('Saving course:', { courseData, content });
    alert('Course saved successfully! It will be reviewed before being published to the marketplace.');
  };

  const handlePublish = () => {
    // In a real app, this would publish the course to the marketplace
    console.log('Publishing course:', { courseData, content });
    alert('Course published to marketplace! Students can now enroll and you can start earning tokens.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-textPrimary">Create Course</h1>
          <p className="text-textSecondary">Share your knowledge and earn tokens</p>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={handleSaveCourse}
            className="btn-secondary flex items-center"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Draft
          </button>
          <button
            onClick={handlePublish}
            className="btn-primary flex items-center"
          >
            <Upload className="w-4 h-4 mr-2" />
            Publish Course
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-surface rounded-lg shadow-card">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'info', label: 'Course Info', icon: null },
              { id: 'content', label: 'Content', icon: null },
              { id: 'preview', label: 'Preview', icon: Eye },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-primary text-primary'
                    : 'border-transparent text-textSecondary hover:text-textPrimary'
                }`}
              >
                <div className="flex items-center">
                  {tab.icon && <tab.icon className="w-4 h-4 mr-2" />}
                  {tab.label}
                </div>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'info' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Course Title
                  </label>
                  <input
                    type="text"
                    value={courseData.title}
                    onChange={(e) => setCourseData({ ...courseData, title: e.target.value })}
                    placeholder="Enter course title"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Category
                  </label>
                  <select
                    value={courseData.category}
                    onChange={(e) => setCourseData({ ...courseData, category: e.target.value })}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Difficulty Level
                  </label>
                  <select
                    value={courseData.level}
                    onChange={(e) => setCourseData({ ...courseData, level: e.target.value as any })}
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Estimated Time
                  </label>
                  <input
                    type="text"
                    value={courseData.estimatedTime}
                    onChange={(e) => setCourseData({ ...courseData, estimatedTime: e.target.value })}
                    placeholder="e.g., 2 hours"
                    className="w-full p-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Course Description
                </label>
                <textarea
                  value={courseData.description}
                  onChange={(e) => setCourseData({ ...courseData, description: e.target.value })}
                  placeholder="Describe what students will learn in this course"
                  rows={4}
                  className="w-full p-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="font-semibold text-textPrimary mb-4">Monetization Settings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Token Price (SKL)
                    </label>
                    <div className="relative">
                      <Coins className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-5 h-5" />
                      <input
                        type="number"
                        value={courseData.tokenPrice}
                        onChange={(e) => setCourseData({ ...courseData, tokenPrice: Number(e.target.value) })}
                        placeholder="50"
                        className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <input
                      type="checkbox"
                      id="nft-course"
                      className="w-4 h-4 text-primary"
                    />
                    <label htmlFor="nft-course" className="text-sm text-textPrimary">
                      Mint as NFT for exclusive ownership rights
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'content' && (
            <ContentEditor onSave={setContent} />
          )}

          {activeTab === 'preview' && (
            <div className="space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-textPrimary mb-4">Course Preview</h3>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-textPrimary mb-2">
                      {courseData.title || 'Untitled Course'}
                    </h2>
                    <p className="text-textSecondary mb-4">
                      {courseData.description || 'No description provided'}
                    </p>
                    <div className="flex items-center space-x-4 text-sm text-textSecondary">
                      <span>{courseData.category}</span>
                      <span>•</span>
                      <span>{courseData.level}</span>
                      <span>•</span>
                      <span>{courseData.estimatedTime || 'Duration TBD'}</span>
                    </div>
                  </div>
                  <div className="bg-surface rounded-lg p-4 shadow-card">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent mb-2">
                        {courseData.tokenPrice} SKL
                      </div>
                      <button className="w-full btn-primary">
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-surface rounded-lg shadow-card p-6">
                <h4 className="font-semibold text-textPrimary mb-4">Course Content</h4>
                {content.length === 0 ? (
                  <p className="text-textSecondary">No content added yet. Go to the Content tab to add modules.</p>
                ) : (
                  <div className="space-y-3">
                    {content.map((block, index) => (
                      <div key={block.id} className="flex items-center p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-textPrimary">
                          Module {index + 1}: {block.type.charAt(0).toUpperCase() + block.type.slice(1)} Content
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}