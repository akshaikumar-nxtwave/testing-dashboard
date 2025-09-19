import React, { useState } from 'react';
import { X, Server, Database, Code2 } from 'lucide-react';
import { Candidate } from '../types/candidate';

interface BackendEditModalProps {
  candidate: Candidate;
  onClose: () => void;
  onSave: (candidate: Candidate) => void;
}

export default function BackendEditModal({ candidate, onClose, onSave }: BackendEditModalProps) {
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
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
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
              />
            ) : (
              <textarea
                value={formData[field.key] as string}
                onChange={(e) => handleInputChange(field.key, e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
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
        <div className="bg-gradient-to-r from-orange-600 to-orange-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold">Backend Assessment</h2>
              <p className="text-orange-100 mt-1">{candidate.candidateName}</p>
            </div>
            <button onClick={onClose} className="text-white hover:text-orange-200">
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="space-y-8">
            {/* Python Skills */}
            {renderSkillSection(
              'Python Skills',
              <Code2 className="w-5 h-5 text-green-600" />,
              [
                { key: 'pythonTheory', label: 'Python Theory', type: 'textarea' },
                { key: 'pythonCodingEasy', label: 'Python Coding - Easy', type: 'textarea' },
                { key: 'pythonMedium', label: 'Python Coding - Medium', type: 'textarea' },
                { key: 'pythonCodingHard', label: 'Python Coding - Hard', type: 'textarea' },
                { key: 'pythonOverallRating', label: 'Python Overall Rating', type: 'number' }
              ]
            )}

            {/* Node.js Skills */}
            {renderSkillSection(
              'Node.js Skills',
              <Server className="w-5 h-5 text-emerald-600" />,
              [
                { key: 'nodeTheory', label: 'Node.js Theory', type: 'textarea' },
                { key: 'nodeCodingEasy', label: 'Node.js Coding - Easy', type: 'textarea' },
                { key: 'nodeCodingMedium', label: 'Node.js Coding - Medium', type: 'textarea' },
                { key: 'nodeCodingHard', label: 'Node.js Coding - Hard', type: 'textarea' },
                { key: 'nodeOverallRating', label: 'Node.js Overall Rating', type: 'number' }
              ]
            )}

            {/* SQL/Database Skills */}
            {renderSkillSection(
              'SQL & Database Skills',
              <Database className="w-5 h-5 text-purple-600" />,
              [
                { key: 'sqlTheory', label: 'SQL Theory', type: 'textarea' },
                { key: 'sqlCodingEasy', label: 'SQL Coding - Easy', type: 'textarea' },
                { key: 'sqlCodingMedium', label: 'SQL Coding - Medium', type: 'textarea' },
                { key: 'sqlCodingHard', label: 'SQL Coding - Hard', type: 'textarea' },
                { key: 'sqlOverallRating', label: 'SQL Overall Rating', type: 'number' }
              ]
            )}

            {/* Final Assessment */}
            <div className="bg-blue-50 rounded-lg p-6 space-y-4">
              <h4 className="text-lg font-semibold text-blue-800 mb-4">Final Assessment</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Strongest Skills</label>
                  <input
                    type="text"
                    value={formData.strongestSkill}
                    onChange={(e) => handleInputChange('strongestSkill', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Placement Status</label>
                  <select
                    value={formData.placementStatus}
                    onChange={(e) => handleInputChange('placementStatus', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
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
              className="px-6 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors"
            >
              Save Backend Assessment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}