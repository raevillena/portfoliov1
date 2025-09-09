import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Certifications } from './components/Certifications';
import { Conferences } from './components/Conferences';
import { Contact } from './components/Contact';
import { usePortfolio } from './hooks/usePortfolio';
import './App.css';

function App() {
  const { data: portfolioData, loading, error } = usePortfolio();

  // Show loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-red-600 text-6xl mb-4">⚠️</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Oops! Something went wrong</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Show portfolio if data is loaded
  if (!portfolioData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-gray-600 text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">No portfolio data found</h2>
          <p className="text-gray-600">Please check your backend connection.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header personalInfo={portfolioData.personalInfo} />
      <Hero personalInfo={portfolioData.personalInfo} />
      <Projects projects={portfolioData.projects} />
      <Skills skills={portfolioData.skills} />
      <Experience experience={portfolioData.experience} />
      <Certifications 
        certifications={portfolioData.certifications || []} 
        affiliations={portfolioData.affiliations || []} 
      />
      <Conferences 
        conferences={portfolioData.conferences || []} 
        trainings={portfolioData.trainings || []} 
      />
      <Contact contact={portfolioData.personalInfo.contact} />
      
      {/* Footer */}
      <footer className="bg-gradient-to-r from-blue-900 via-indigo-900 to-purple-900 text-white py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-300">
            © {new Date().getFullYear()} {portfolioData.personalInfo.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
