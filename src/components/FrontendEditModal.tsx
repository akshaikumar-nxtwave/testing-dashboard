import React, { useState } from 'react';
import { X, Code, Palette, Zap } from 'lucide-react';
import { Candidate } from '../types/candidate';

interface FrontendEditModalProps {
  candidate: Candidate;
  onClose: () => void;
  onSave: (candidate: Candidate) => void;
}

export default function FrontendEditModal({ candidate, onClose, onSave }: FrontendEditModalProps) {
  const [formData, setFormData] = useState<Candidate>({ ...candidate });

  const handleInputChange = (field: keyof Candidate, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const renderSkillSection = (title: string, icon: React.ReactNode, fields: Array<{key: keyof Candidate, label: string, type?: string}>) => (
    <div className="bg-gray-50 rounded-lg p-6 space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        {icon}
        <h4 className="text-lg font-semibold text-gray-800">{title}</h4>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fields.map(field => (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                value={formData[field.key] as string}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                rows={3}
              />
            ) : field.type === 'number' ? (
              <input
                type="number"
                step="0.1"
                min="0"
                max="5"
                value={formData[field.key] as string}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
              />
            ) : (
              <textarea
                value={formData[field.key] as string}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm"
                rows={2}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Frontend Assessment</h2>
              <p className="text-purple-100 mt-1">{candidate.candidateName}</p>
            </div>
            <button onClick={onClose} className="text-white hover:text-purple-200">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-8">
            {/* Non-Technical Assessment */}
            <div className="bg-blue-50 rounded-lg p-6 space-y-4">
              <h4 className="text-lg font-semibold text-blue-800 mb-4">Non-Technical Assessment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Self Introduction</label>
                  <textarea
                    value={formData.selfIntroduction}
                    onChange={(e) => handleInputChange('selfIntroduction', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Project Explanation</label>
                  <textarea
                    value={formData.projectExplanation}
                    onChange={(e) => handleInputChange('projectExplanation', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Communication</label>
                  <textarea
                    value={formData.communication}
                    onChange={(e) => handleInputChange('communication', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Final Non-Tech Score</label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formData.finalNonTechScore}
                    onChange={(e) => handleInputChange('finalNonTechScore', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>
            </div>

            {/* HTML & CSS Skills */}
            {renderSkillSection(
              'HTML & CSS Skills',
              <Palette className="w-5 h-5 text-orange-600" />,
              [
                { key: 'htmlCssTheory', label: 'HTML & CSS Theory', type: 'textarea' },
                { key: 'htmlCodingEasy', label: 'HTML Coding - Easy', type: 'textarea' },
                { key: 'htmlCodingMedium', label: 'HTML Coding - Medium', type: 'textarea' },
                { key: 'htmlCodingHard', label: 'HTML Coding - Hard', type: 'textarea' },
                { key: 'htmlOverallRating', label: 'HTML Overall Rating', type: 'number' }
              ]
            )}

            {/* JavaScript Skills */}
            {renderSkillSection(
              'JavaScript Skills',
              <Zap className="w-5 h-5 text-yellow-600" />,
              [
                { key: 'javascriptTheory', label: 'JavaScript Theory', type: 'textarea' },
                { key: 'javascriptCodingEasy', label: 'JavaScript Coding - Easy', type: 'textarea' },
                { key: 'javascriptCodingMedium', label: 'JavaScript Coding - Medium', type: 'textarea' },
                { key: 'javascriptCodingHard', label: 'JavaScript Coding - Hard', type: 'textarea' },
                { key: 'javascriptOverallRating', label: 'JavaScript Overall Rating', type: 'number' }
              ]
            )}

            {/* React Skills */}
            {renderSkillSection(
              'React Skills',
              <Code className="w-5 h-5 text-cyan-600" />,
              [
                { key: 'reactTheory', label: 'React Theory', type: 'textarea' },
                { key: 'reactCodingEasy', label: 'React Coding - Easy', type: 'textarea' },
                { key: 'reactCodingMedium', label: 'React Coding - Medium', type: 'textarea' },
                { key: 'reactCodingHard', label: 'React Coding - Hard', type: 'textarea' },
                { key: 'reactOverallRating', label: 'React Overall Rating', type: 'number' }
              ]
            )}

            {/* Final Assessment */}
            <div className="bg-green-50 rounded-lg p-6 space-y-4">
              <h4 className="text-lg font-semibold text-green-800 mb-4">Final Assessment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Strongest Skills</label>
                  <input
                    type="text"
                    value={formData.strongestSkill}
                    onChange={(e) => handleInputChange('strongestSkill', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Placement Status</label>
                  <select
                    value={formData.placementStatus}
                    onChange={(e) => handleInputChange('placementStatus', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  >
                    <option value="">Select Status</option>
                    <option value="Selected">Selected</option>
                    <option value="Under Review">Under Review</option>
                    <option value="Rejected">Rejected</option>
                    <option value="On Hold">On Hold</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Final Feedback from Interviewer</label>
                <textarea
                  value={formData.finalFeedbackFromInterviewer}
                  onChange={(e) => handleInputChange('finalFeedbackFromInterviewer', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                  rows={4}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t mt-8">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-colors"
            >
              Save Frontend Assessment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}