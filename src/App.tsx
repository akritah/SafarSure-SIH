import React, { useState } from 'react';
import Login from './components/Login';
import Signup from './components/Signup';

function App() {
  const [currentView, setCurrentView] = useState<'login' | 'signup'>('login');

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-400 via-white to-green-500 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 -right-4 w-72 h-72 bg-green-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 p-6">
        <div className="flex justify-center space-x-4">
          <button
            onClick={() => setCurrentView('login')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-medium ${
              currentView === 'login'
                ? 'bg-white/30 backdrop-blur-md text-white shadow-lg border border-white/20'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setCurrentView('signup')}
            className={`px-6 py-2 rounded-full transition-all duration-300 font-medium ${
              currentView === 'signup'
                ? 'bg-white/30 backdrop-blur-md text-white shadow-lg border border-white/20'
                : 'text-gray-600 hover:text-gray-800'
            }`}
          >
            Sign Up
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10">
        {currentView === 'login' ? (
          <Login onSwitchToSignup={() => setCurrentView('signup')} />
        ) : (
          <Signup onSwitchToLogin={() => setCurrentView('login')} />
        )}
      </div>
    </div>
  );
}

export default App;