import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './styles/main.css';
import EntryPage from './pages/EntryPage';
import StudentHomePage from './pages/StudentHomePage';
import DriverPanelPage from './pages/DriverPanelPage';

function App() {
  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<EntryPage />} />
          <Route path="/student" element={<StudentHomePage />} />
          <Route path="/driver" element={<DriverPanelPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
