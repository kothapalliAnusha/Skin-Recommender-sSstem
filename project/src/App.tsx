import { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { SkinAnalysis } from './pages/SkinAnalysis';
import { Recommendations } from './pages/Recommendations';
import { Profile } from './pages/Profile';
import { initializeDatabase } from './utils/seedData';

type Page = 'landing' | 'login' | 'signup' | 'dashboard' | 'analysis' | 'recommendations' | 'profile';

function AppContent() {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [pageData, setPageData] = useState<any>(null);

  useEffect(() => {
    initializeDatabase();
  }, []);

  useEffect(() => {
    if (!loading) {
      if (user) {
        if (currentPage === 'landing' || currentPage === 'login' || currentPage === 'signup') {
          setCurrentPage('dashboard');
        }
      } else {
        if (currentPage !== 'landing' && currentPage !== 'login' && currentPage !== 'signup') {
          setCurrentPage('landing');
        }
      }
    }
  }, [user, loading]);

  const handleNavigate = (page: string, data?: any) => {
    setCurrentPage(page as Page);
    setPageData(data || null);
    window.scrollTo(0, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-emerald-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {user && <Navbar onNavigate={handleNavigate} />}

      {currentPage === 'landing' && <Landing onNavigate={handleNavigate} />}
      {currentPage === 'login' && <Login onNavigate={handleNavigate} />}
      {currentPage === 'signup' && <Signup onNavigate={handleNavigate} />}
      {currentPage === 'dashboard' && user && <Dashboard onNavigate={handleNavigate} />}
      {currentPage === 'analysis' && user && <SkinAnalysis onNavigate={handleNavigate} />}
      {currentPage === 'recommendations' && user && (
        <Recommendations
          analysisId={pageData?.analysisId}
          onNavigate={handleNavigate}
        />
      )}
      {currentPage === 'profile' && user && <Profile onNavigate={handleNavigate} />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
