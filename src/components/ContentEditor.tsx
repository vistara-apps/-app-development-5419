import React, { useState } from 'react';
import { Plus, Save, Type, Video, HelpCircle } from 'lucide-react';

interface ContentBlock {
  id: string;
  type: 'text' | 'video' | 'quiz';
  content: any;
}

interface ContentEditorProps {
  variant?: 'text' | 'video' | 'quiz';
  onSave: (content: ContentBlock[]) => void;
}

export function ContentEditor({ variant, onSave }: ContentEditorProps) {
  const [blocks, setBlocks] = useState<ContentBlock[]>([]);
  const [activeBlock, setActiveBlock] = useState<string | null>(null);

  const addBlock = (type: 'text' | 'video' | 'quiz') => {
    const newBlock: ContentBlock = {
      id: Date.now().toString(),
      type,
      content: type === 'text' ? '' : type === 'video' ? { url: '', duration: '' } : { question: '', options: ['', ''], answer: 0 }
    };
    setBlocks([...blocks, newBlock]);
    setActiveBlock(newBlock.id);
  };

  const updateBlock = (id: string, content: any) => {
    setBlocks(blocks.map(block => 
      block.id === id ? { ...block, content } : block
    ));
  };

  const removeBlock = (id: string) => {
    setBlocks(blocks.filter(block => block.id !== id));
    if (activeBlock === id) setActiveBlock(null);
  };

  const renderTextEditor = (block: ContentBlock) => (
    <div className="space-y-4">
      <textarea
        value={block.content}
        onChange={(e) => updateBlock(block.id, e.target.value)}
        placeholder="Enter your text content here..."
        className="w-full h-32 p-4 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none resize-none"
      />
    </div>
  );

  const renderVideoEditor = (block: ContentBlock) => (
    <div className="space-y-4">
      <input
        type="url"
        value={block.content.url || ''}
        onChange={(e) => updateBlock(block.id, { ...block.content, url: e.target.value })}
        placeholder="Video URL"
        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
      />
      <input
        type="text"
        value={block.content.duration || ''}
        onChange={(e) => updateBlock(block.id, { ...block.content, duration: e.target.value })}
        placeholder="Duration (e.g., 15 min)"
        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
      />
    </div>
  );

  const renderQuizEditor = (block: ContentBlock) => (
    <div className="space-y-4">
      <input
        type="text"
        value={block.content.question || ''}
        onChange={(e) => updateBlock(block.id, { ...block.content, question: e.target.value })}
        placeholder="Enter your question"
        className="w-full p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
      />
      
      {block.content.options?.map((option: string, index: number) => (
        <div key={index} className="flex items-center space-x-2">
          <input
            type="radio"
            name={`answer-${block.id}`}
            checked={block.content.answer === index}
            onChange={() => updateBlock(block.id, { ...block.content, answer: index })}
            className="text-primary"
          />
          <input
            type="text"
            value={option}
            onChange={(e) => {
              const newOptions = [...block.content.options];
              newOptions[index] = e.target.value;
              updateBlock(block.id, { ...block.content, options: newOptions });
            }}
            placeholder={`Option ${index + 1}`}
            className="flex-1 p-3 border-2 border-gray-200 rounded-lg focus:border-primary focus:outline-none"
          />
        </div>
      ))}
      
      <button
        onClick={() => {
          const newOptions = [...(block.content.options || []), ''];
          updateBlock(block.id, { ...block.content, options: newOptions });
        }}
        className="text-primary hover:text-blue-600 text-sm"
      >
        + Add Option
      </button>
    </div>
  );

  return (
    <div className="bg-surface rounded-lg shadow-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-textPrimary">Content Editor</h3>
        <button
          onClick={() => onSave(blocks)}
          className="btn-primary flex items-center"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Content
        </button>
      </div>

      {/* Add Block Buttons */}
      <div className="flex space-x-4 mb-6">
        <button
          onClick={() => addBlock('text')}
          className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
        >
          <Type className="w-4 h-4 mr-2" />
          Add Text
        </button>
        <button
          onClick={() => addBlock('video')}
          className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
        >
          <Video className="w-4 h-4 mr-2" />
          Add Video
        </button>
        <button
          onClick={() => addBlock('quiz')}
          className="flex items-center px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
        >
          <HelpCircle className="w-4 h-4 mr-2" />
          Add Quiz
        </button>
      </div>

      {/* Content Blocks */}
      <div className="space-y-6">
        {blocks.map((block, index) => (
          <div
            key={block.id}
            className="border-2 border-gray-200 rounded-lg p-4"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium capitalize">
                {block.type} Block {index + 1}
              </h4>
              <button
                onClick={() => removeBlock(block.id)}
                className="text-red-500 hover:text-red-600 text-sm"
              >
                Remove
              </button>
            </div>

            {block.type === 'text' && renderTextEditor(block)}
            {block.type === 'video' && renderVideoEditor(block)}
            {block.type === 'quiz' && renderQuizEditor(block)}
          </div>
        ))}
      </div>

      {blocks.length === 0 && (
        <div className="text-center py-12 text-textSecondary">
          <Plus className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No content blocks yet. Add some content to get started!</p>
        </div>
      )}
    </div>
  );
}