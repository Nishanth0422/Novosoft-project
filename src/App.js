



import './App.css';
import Dashboard from './components/Dashboard/Dashboard';
import Header from './components/Header/Header';
import History from './components/History/History';
import Profile from './components/profile/profile';
import Qr from './components/QR/qr';
import Sidebar from './components/Sidebar/Sidebar';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <div className="App-container">
          <Sidebar />
          <div className="App-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/qr" element={<Qr />} />
              <Route path="/history" element={<History />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}

export default App;
