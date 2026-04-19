import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Market from './pages/Market';
import Analyze from './pages/Analyze';
import Settings from './pages/Settings';
import Pilot from './pages/Pilot';
import Build from './pages/Build';
import Login from './pages/Login';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Market />} />
          <Route path="analyze" element={<Analyze />} />
          <Route path="settings" element={<Settings />} />
          <Route path="pilot" element={<Pilot />} />
          <Route path="build" element={<Build />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
