import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './layouts/Navbar';
import Footer from './layouts/Footer';
import SupportFAB from './components/SupportFAB'; // Import the FAB

// Page Imports
import Home from './pages/Home';
import BrowseJobs from './pages/BrowseJobs';
import JobDetails from './pages/JobDetails';
import PostJob from './pages/PostJob';
import Dashboard from './pages/Dashboard';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
        <Route path="/jobs" element={<PageWrapper><BrowseJobs /></PageWrapper>} />
        <Route path="/jobs/:id" element={<PageWrapper><JobDetails /></PageWrapper>} />
        <Route path="/post-job" element={<PageWrapper><PostJob /></PageWrapper>} />
        <Route path="/dashboard" element={<PageWrapper><Dashboard /></PageWrapper>} />
        <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
      </Routes>
    </AnimatePresence>
  );
};

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3 }}
  >
    {children}
  </motion.div>
);

const NotFound = () => (
  <div className="flex flex-col items-center justify-center h-[60vh]">
    <h1 className="text-6xl font-black text-gray-200 mb-4">404</h1>
    <p className="text-xl text-gray-500 font-medium">Page Not Found</p>
  </div>
);

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-white selection:bg-blue-100 selection:text-blue-700">
        <Navbar />
        
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>

        {/* Global Components */}
        <SupportFAB />
        <Footer />
      </div>
    </Router>
  );
}

export default App;