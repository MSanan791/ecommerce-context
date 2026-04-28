import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/Layout';
import Market from './pages/Market';
import Analyze from './pages/Analyze';
import Settings from './pages/Settings';
import Pilot from './pages/Pilot';
import Build from './pages/Build';
import Login from './pages/Login';
import Signup from './pages/Signup';

function App() {
  return (
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        {/* Redirect root to login initially */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/app" element={<Layout />}>
          <Route index element={<Market />} />
          <Route path="analyze" element={<Analyze />} />
          <Route path="settings" element={<Settings />} />
          <Route path="pilot" element={<Pilot />} />
          <Route path="build" element={<Build />} />
        </Route>
      </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
