// App.jsx - Main Router
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import FeedbackForm from './FeedbackForm';
import AdminDashboard from './AdminDashboard';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FeedbackForm />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;