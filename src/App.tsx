import React, { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Dashboard } from './pages/Dashboard';
import { Courses } from './pages/Courses';
import { Credentials } from './pages/Credentials';
import { Create } from './pages/Create';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onPageChange={setCurrentPage} />;
      case 'courses':
        return <Courses onPageChange={setCurrentPage} />;
      case 'credentials':
        return <Credentials />;
      case 'create':
        return <Create />;
      default:
        return <Dashboard onPageChange={setCurrentPage} />;
    }
  };

  return (
    <AppShell currentPage={currentPage} onPageChange={setCurrentPage}>
      {renderPage()}
    </AppShell>
  );
}

export default App;