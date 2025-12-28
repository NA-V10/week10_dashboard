import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import UsersPage from './pages/Users';
import ReportsPage from './pages/Reports';
import SettingsPage from './pages/Settings';
import { useStore } from './store/useStore';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const { isSidebarOpen, updateStats } = useStore();

  useEffect(() => {
    const interval = setInterval(() => {
      updateStats();
    }, 3000);
    return () => clearInterval(interval);
  }, [updateStats]);

  return (
    <Router>
      <div className="flex min-h-screen">
        <Sidebar />

        <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <Navbar />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="px-4"
          >
            <AnimatePresence mode="wait">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/users" element={<UsersPage />} />
                <Route path="/reports" element={<ReportsPage />} />
                <Route path="/settings" element={<SettingsPage />} />
              </Routes>
            </AnimatePresence>
          </motion.div>
        </main>
      </div>
    </Router>
  );
}

export default App;
