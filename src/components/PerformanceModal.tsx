import React, { useState } from 'react';
import { X, User, Phone, Mail, ExternalLink } from 'lucide-react';
import { Candidate } from '../types/candidate';

interface PerformanceModalProps {
  candidate: Candidate;
  onClose: () => void;
}

export default function PerformanceModal({ candidate, onClose }: PerformanceModalProps) {
  const [currentView, setCurrentView] = useState<'overview' | 'frontend' | 'backend'>('overview');

  const frontendSkills = [
    { name: 'HTML & CSS Theory', score: candidate.htmlCssTheory, rating: candidate.htmlOverallRating },
    { name: 'HTML Coding Easy', score: candidate.htmlCodingEasy },
    { name: 'HTML Coding Medium', score: candidate.htmlCodingMedium },
    { name: 'HTML Coding Hard', score: candidate.htmlCodingHard },
    { name: 'JavaScript Theory', score: candidate.javascriptTheory },
    { name: 'JavaScript Easy', score: candidate.javascriptCodingEasy },
    { name: 'JavaScript Medium', score: candidate.javascriptCodingMedium },
    { name: 'JavaScript Hard', score: candidate.javascriptCodingHard },
    { name: 'React Theory', score: candidate.reactTheory },
    { name: 'React Easy', score: candidate.reactCodingEasy },
    { name: 'React Medium', score: candidate.reactCodingMedium },
    { name: 'React Hard', score: candidate.reactCodingHard },
  ];

  const backendSkills = [
    { name: 'Python Theory', score: candidate.pythonTheory },
    { name: 'Python Easy', score: candidate.pythonCodingEasy },
    { name: 'Python Medium', score: candidate.pythonMedium },
    { name: 'Python Hard', score: candidate.pythonCodingHard },
    { name: 'Node Theory', score: candidate.nodeTheory },
    { name: 'Node Easy', score: candidate.nodeCodingEasy },
    { name: 'Node Medium', score: candidate.nodeCodingMedium },
    { name: 'Node Hard', score: candidate.nodeCodingHard },
    { name: 'SQL Theory', score: candidate.sqlTheory },
    { name: 'SQL Easy', score: candidate.sqlCodingEasy },
    { name: 'SQL Medium', score: candidate.sqlCodingMedium },
    { name: 'SQL Hard', score: candidate.sqlCodingHard },
  ];

  const overallRatings = [
    { name: 'HTML Overall', score: candidate.htmlOverallRating, color: 'bg-blue-500' },
    { name: 'JavaScript Overall', score: candidate.javascriptOverallRating, color: 'bg-yellow-500' },
    { name: 'React Overall', score: candidate.reactOverallRating, color: 'bg-cyan-500' },
    { name: 'Python Overall', score: candidate.pythonOverallRating, color: 'bg-green-500' },
    { name: 'Node Overall', score: candidate.nodeOverallRating, color: 'bg-emerald-500' },
    { name: 'SQL Overall', score: candidate.sqlOverallRating, color: 'bg-purple-500' },
  ];

  const getScoreColor = (score: string) => {
    if (!score || score === '') return 'text-gray-400 bg-gray-50';
    const numScore = parseFloat(score);
    if (isNaN(numScore)) return 'text-gray-600 bg-gray-50';
    if (numScore >= 4.5) return 'text-green-600 bg-green-50';
    if (numScore >= 3.5) return 'text-blue-600 bg-blue-50';
    if (numScore >= 2.5) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const getScoreWidth = (score: string) => {
    if (!score || score === '') return '0%';
    const numScore = parseFloat(score);
    if (isNaN(numScore)) return '0%';
    return `${(numScore / 5) * 100}%`;
  };

  const renderSkillSection = (skills: { name: string; score: string; rating?: string; }[], title: string) => (
    <div className="space-y-4">
      <h4 className="text-lg font-semibold text-gray-900 mb-4">{title}</h4>
      {skills.map((skill, index) => (
        skill.score && skill.score !== '' && (
          <div key={index} className="p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{skill.name}</span>
              <span className={`px-2 py-1 rounded text-xs font-medium ${getScoreColor(skill.score)}`}>
                {typeof skill.score === 'string' && !isNaN(parseFloat(skill.score)) 
                  ? `${skill.score}/5` 
                  : 'Feedback'
                }
              </span>
            </div>
            {typeof skill.score === 'string' && !isNaN(parseFloat(skill.score)) ? (
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    parseFloat(skill.score) >= 4.5 ? 'bg-green-500' :
                    parseFloat(skill.score) >= 3.5 ? 'bg-blue-500' :
                    parseFloat(skill.score) >= 2.5 ? 'bg-yellow-500' : 'bg-red-500'
                  }`}
                  style={{ width: getScoreWidth(skill.score) }}
                />
              </div>
            ) : (
              <div className="text-sm text-gray-600 bg-white p-2 rounded border">
                {skill.score}
              </div>
            )}
          </div>
        )
      ))}
    </div>
  );

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white bg-opacity-20 w-12 h-12 rounded-full flex items-center justify-center">
                <User className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-2xl font-bold">{candidate.candidateName}</h2>
                <p className="text-blue-100 flex items-center mt-1">
                  <Phone className="w-4 h-4 mr-2" />
                  {candidate.mobileNumber}
                </p>
              </div>
            </div>
            <button onClick={onClose} className="text-white hover:text-blue-200">
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 mt-6 bg-white bg-opacity-10 rounded-lg p-1">
            <button
              onClick={() => setCurrentView('overview')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === 'overview' 
                  ? 'bg-white text-blue-600' 
                  : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Overview
            </button>
            <button
              onClick={() => setCurrentView('frontend')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === 'frontend' 
                  ? 'bg-white text-blue-600' 
                  : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Frontend Skills
            </button>
            <button
              onClick={() => setCurrentView('backend')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                currentView === 'backend' 
                  ? 'bg-white text-blue-600' 
                  : 'text-white hover:bg-white hover:bg-opacity-20'
              }`}
            >
              Backend Skills
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-200px)]">
          {currentView === 'overview' && (
            <div className="space-y-8">
              {/* Basic Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500 mb-1">Email</p>
                  <p className="text-gray-900 flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    {candidate.candidateMailId}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500 mb-1">Interview Status</p>
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                    candidate.interviewStatus === 'Completed' ? 'bg-green-100 text-green-800' :
                    candidate.interviewStatus === 'Scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {candidate.interviewStatus}
                  </span>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-500 mb-1">Non-Tech Score</p>
                  <p className="text-2xl font-bold text-blue-600">{candidate.finalNonTechScore || 'N/A'}</p>
                </div>
              </div>

              {/* Overall Ratings */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">Overall Technical Ratings</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {overallRatings.map((rating, index) => (
                    rating.score && rating.score !== '' && (
                      <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-sm font-medium text-gray-700">{rating.name}</span>
                          <span className="text-lg font-bold text-gray-900">{rating.score}/5</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div
                            className={`h-3 rounded-full transition-all duration-500 ${rating.color}`}
                            style={{ width: getScoreWidth(rating.score) }}
                          />
                        </div>
                      </div>
                    )
                  ))}
                </div>
              </div>

              {/* Interview Feedback */}
              {candidate.finalFeedbackFromInterviewer && (
                <div className="bg-gray-50 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Interviewer Feedback</h3>
                  <p className="text-gray-700 leading-relaxed">{candidate.finalFeedbackFromInterviewer}</p>
                </div>
              )}

              {/* Additional Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {candidate.strongestSkill && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <h4 className="font-medium text-green-800 mb-2">Strongest Skills</h4>
                    <p className="text-green-700">{candidate.strongestSkill}</p>
                  </div>
                )}
                {candidate.placementStatus && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-medium text-blue-800 mb-2">Placement Status</h4>
                    <p className="text-blue-700">{candidate.placementStatus}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentView === 'frontend' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">Frontend Skills Assessment</h3>
                <div className="text-sm text-gray-500">
                  Interview Date: {candidate.frontendInterviewDate || 'Not scheduled'}
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  {renderSkillSection(
                    frontendSkills.filter(skill => skill.name.includes('HTML')), 
                    'HTML & CSS Skills'
                  )}
                </div>
                <div>
                  {renderSkillSection(
                    frontendSkills.filter(skill => skill.name.includes('JavaScript')), 
                    'JavaScript Skills'
                  )}
                </div>
              </div>
              
              <div>
                {renderSkillSection(
                  frontendSkills.filter(skill => skill.name.includes('React')), 
                  'React Skills'
                )}
              </div>
            </div>
          )}

          {currentView === 'backend' && (
            <div className="space-y-8">
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-gray-900">Backend Skills Assessment</h3>
                <div className="text-sm text-gray-500">
                  Interview Date: {candidate.backendInterviewDate || 'Not scheduled'}
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  {renderSkillSection(
                    backendSkills.filter(skill => skill.name.includes('Python')), 
                    'Python Skills'
                  )}
                </div>
                <div>
                  {renderSkillSection(
                    backendSkills.filter(skill => skill.name.includes('Node')), 
                    'Node.js Skills'
                  )}
                </div>
              </div>
              
              <div>
                {renderSkillSection(
                  backendSkills.filter(skill => skill.name.includes('SQL')), 
                  'Database/SQL Skills'
                )}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-between">
          <div className="text-sm text-gray-500">
            Last updated: {new Date().toLocaleDateString()}
          </div>
          <div className="flex items-center space-x-2">
            {candidate.candidateResumeLink && (
              <a
                href={candidate.candidateResumeLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-1 text-sm text-blue-600 hover:text-blue-700 border border-blue-200 rounded-md hover:bg-blue-50"
              >
                <ExternalLink className="w-4 h-4 mr-1" />
                Resume
              </a>
            )}
            {candidate.meetingLink && (
              <a
                href={candidate.meetingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center px-3 py-1 text-sm text-green-600 hover:text-green-700 border border-green-200 rounded-md hover:bg-green-50"
              >
                <ExternalLink className="w-4 h-4 mr-1" />
                Meeting
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}