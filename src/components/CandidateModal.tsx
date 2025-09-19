import React, { useState } from 'react';
import { X, Calendar, Clock, User, Mail, Phone, Link } from 'lucide-react';
import { Candidate } from '../types/candidate';

interface CandidateModalProps {
  candidate: Candidate | null;
  onClose: () => void;
  onSave: (candidate: Omit<Candidate, 'userId'>) => void;
}

export default function CandidateModal({ candidate, onClose, onSave }: CandidateModalProps) {
  const [formData, setFormData] = useState<Omit<Candidate, 'userId'>>(() => ({
    candidateName: candidate?.candidateName || '',
    mobileNumber: candidate?.mobileNumber || '',
    frontendInterviewDate: candidate?.frontendInterviewDate || '',
    frontendTimeSlotPreference: candidate?.frontendTimeSlotPreference || '',
    backendInterviewDate: candidate?.backendInterviewDate || '',
    backendTimeSlotPreference: candidate?.backendTimeSlotPreference || '',
    candidateMailId: candidate?.candidateMailId || '',
    candidateResumeLink: candidate?.candidateResumeLink || '',
    meetingLink: candidate?.meetingLink || '',
    interviewDate: candidate?.interviewDate || '',
    interviewTime: candidate?.interviewTime || '',
    interviewDuration: candidate?.interviewDuration || '1hr',
    interviewStatus: candidate?.interviewStatus || 'Scheduled',
    selfIntroduction: candidate?.selfIntroduction || '',
    projectExplanation: candidate?.projectExplanation || '',
    communication: candidate?.communication || '',
    finalNonTechScore: candidate?.finalNonTechScore || '',
    htmlCssTheory: candidate?.htmlCssTheory || '',
    htmlCodingEasy: candidate?.htmlCodingEasy || '',
    htmlCodingMedium: candidate?.htmlCodingMedium || '',
    htmlCodingHard: candidate?.htmlCodingHard || '',
    htmlOverallRating: candidate?.htmlOverallRating || '',
    javascriptTheory: candidate?.javascriptTheory || '',
    javascriptCodingEasy: candidate?.javascriptCodingEasy || '',
    javascriptCodingMedium: candidate?.javascriptCodingMedium || '',
    javascriptCodingHard: candidate?.javascriptCodingHard || '',
    javascriptOverallRating: candidate?.javascriptOverallRating || '',
    reactTheory: candidate?.reactTheory || '',
    reactCodingEasy: candidate?.reactCodingEasy || '',
    reactCodingMedium: candidate?.reactCodingMedium || '',
    reactCodingHard: candidate?.reactCodingHard || '',
    reactOverallRating: candidate?.reactOverallRating || '',
    pythonTheory: candidate?.pythonTheory || '',
    pythonCodingEasy: candidate?.pythonCodingEasy || '',
    pythonMedium: candidate?.pythonMedium || '',
    pythonCodingHard: candidate?.pythonCodingHard || '',
    pythonOverallRating: candidate?.pythonOverallRating || '',
    nodeTheory: candidate?.nodeTheory || '',
    nodeCodingEasy: candidate?.nodeCodingEasy || '',
    nodeCodingMedium: candidate?.nodeCodingMedium || '',
    nodeCodingHard: candidate?.nodeCodingHard || '',
    nodeOverallRating: candidate?.nodeOverallRating || '',
    sqlTheory: candidate?.sqlTheory || '',
    sqlCodingEasy: candidate?.sqlCodingEasy || '',
    sqlCodingMedium: candidate?.sqlCodingMedium || '',
    sqlCodingHard: candidate?.sqlCodingHard || '',
    sqlOverallRating: candidate?.sqlOverallRating || '',
    finalFeedbackFromInterviewer: candidate?.finalFeedbackFromInterviewer || '',
    strongestSkill: candidate?.strongestSkill || '',
    placementStatus: candidate?.placementStatus || ''
  }));

  const handleInputChange = (field: keyof Omit<Candidate, 'userId'>, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const isEditing = !!candidate;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900">
            {isEditing ? 'Edit Candidate' : 'Add New Candidate'}
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Basic Information */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <User className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Candidate Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.candidateName}
                  onChange={(e) => handleInputChange('candidateName', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Number *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.mobileNumber}
                  onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.candidateMailId}
                  onChange={(e) => handleInputChange('candidateMailId', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Resume Link
                </label>
                <input
                  type="url"
                  value={formData.candidateResumeLink}
                  onChange={(e) => handleInputChange('candidateResumeLink', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Interview Scheduling */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 mb-4">
              <Calendar className="w-5 h-5 text-green-600" />
              <h3 className="text-lg font-medium text-gray-900">Interview Scheduling</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frontend Interview Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.frontendInterviewDate}
                  onChange={(e) => handleInputChange('frontendInterviewDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Frontend Time Preference
                </label>
                <input
                  type="time"
                  value={formData.frontendTimeSlotPreference}
                  onChange={(e) => handleInputChange('frontendTimeSlotPreference', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Backend Interview Date *
                </label>
                <input
                  type="date"
                  required
                  value={formData.backendInterviewDate}
                  onChange={(e) => handleInputChange('backendInterviewDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Backend Time Preference
                </label>
                <input
                  type="time"
                  value={formData.backendTimeSlotPreference}
                  onChange={(e) => handleInputChange('backendTimeSlotPreference', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Final Interview Date
                </label>
                <input
                  type="text"
                  placeholder="e.g., Jul-22"
                  value={formData.interviewDate}
                  onChange={(e) => handleInputChange('interviewDate', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Final Interview Time
                </label>
                <input
                  type="text"
                  placeholder="e.g., 1:00:00 PM"
                  value={formData.interviewTime}
                  onChange={(e) => handleInputChange('interviewTime', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Interview Status
                </label>
                <select
                  value={formData.interviewStatus}
                  onChange={(e) => handleInputChange('interviewStatus', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="Scheduled">Scheduled</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Meeting Link
                </label>
                <input
                  type="url"
                  value={formData.meetingLink}
                  onChange={(e) => handleInputChange('meetingLink', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Assessment Scores - Only show for editing */}
          {isEditing && (
            <div className="space-y-6">
              <h3 className="text-lg font-medium text-gray-900">Assessment Scores (Optional)</h3>
              
              {/* Non-Technical Assessment */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-800">Non-Technical Assessment</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Self Introduction</label>
                    <textarea
                      value={formData.selfIntroduction}
                      onChange={(e) => handleInputChange('selfIntroduction', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      rows={2}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Communication</label>
                    <textarea
                      value={formData.communication}
                      onChange={(e) => handleInputChange('communication', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      rows={2}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Final Non-Tech Score</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.finalNonTechScore}
                      onChange={(e) => handleInputChange('finalNonTechScore', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Strongest Skill</label>
                    <input
                      type="text"
                      value={formData.strongestSkill}
                      onChange={(e) => handleInputChange('strongestSkill', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Technical Skills - Only show basic overall ratings for space */}
              <div className="bg-gray-50 p-4 rounded-lg space-y-4">
                <h4 className="font-medium text-gray-800">Technical Overall Ratings</h4>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">HTML Overall</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.htmlOverallRating}
                      onChange={(e) => handleInputChange('htmlOverallRating', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">JavaScript Overall</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.javascriptOverallRating}
                      onChange={(e) => handleInputChange('javascriptOverallRating', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">React Overall</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.reactOverallRating}
                      onChange={(e) => handleInputChange('reactOverallRating', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Python Overall</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.pythonOverallRating}
                      onChange={(e) => handleInputChange('pythonOverallRating', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Node Overall</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.nodeOverallRating}
                      onChange={(e) => handleInputChange('nodeOverallRating', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">SQL Overall</label>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={formData.sqlOverallRating}
                      onChange={(e) => handleInputChange('sqlOverallRating', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Final Feedback */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Final Feedback from Interviewer</label>
                <textarea
                  value={formData.finalFeedbackFromInterviewer}
                  onChange={(e) => handleInputChange('finalFeedbackFromInterviewer', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={4}
                />
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-end space-x-4 pt-6 border-t">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
            >
              {isEditing ? 'Update Candidate' : 'Add Candidate'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}