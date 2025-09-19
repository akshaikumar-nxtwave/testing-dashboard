import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './components/Dashboard';
import StudentReport from './components/StudentReport';
import { mockCandidates } from './data/mockCandidates';
import { Candidate } from './types/candidate';

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'dashboard' | 'student'>('login');
  const [currentUser, setCurrentUser] = useState<{ mobile: string; type: 'student' | 'admin' } | null>(null);
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates);

  const handleLogin = (mobile: string, userType: 'student' | 'admin') => {
    setCurrentUser({ mobile, type: userType });
    setCurrentView(userType === 'admin' ? 'dashboard' : 'student');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentView('login');
  };

  const handleAddCandidate = (candidateData: Omit<Candidate, 'userId'>) => {
    const newCandidate: Candidate = {
      ...candidateData,
      userId: crypto.randomUUID(),
    };
    setCandidates(prev => [...prev, newCandidate]);
  };

  const handleEditCandidate = (updatedCandidate: Candidate) => {
    setCandidates(prev => 
      prev.map(candidate => 
        candidate.userId === updatedCandidate.userId ? updatedCandidate : candidate
      )
    );
  };

  // Find the current student's data
  const currentStudentData = currentUser?.type === 'student' 
    ? candidates.find(c => c.mobileNumber === currentUser.mobile)
    : null;

  if (currentView === 'login') {
    return <LoginForm onLogin={handleLogin} />;
  }

  if (currentView === 'dashboard' && currentUser?.type === 'admin') {
    return (
      <Dashboard 
        candidates={candidates}
        onAddCandidate={handleAddCandidate}
        onEditCandidate={handleEditCandidate}
        onLogout={handleLogout}
      />
    );
  }

  if (currentView === 'student' && currentUser?.type === 'student' && currentStudentData) {
    return (
      <StudentReport 
        candidate={currentStudentData}
        onBack={handleLogout}
      />
    );
  }

  // Fallback - shouldn't reach here
  return <LoginForm onLogin={handleLogin} />;
}

export default App;