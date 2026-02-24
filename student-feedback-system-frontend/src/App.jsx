import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/LoginPage';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import SubmitFeedback from './components/SubmitFeedback';
import ViewFeedbacks from './components/ViewFeedbacks';
const App = () => (
  <Router>
    <Routes>
      <Route exact path="/" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/submit" element={<SubmitFeedback />} />
      <Route path="/admin/feedbacks" element={<ViewFeedbacks />} />
    </Routes>
  </Router>
);
export default App;