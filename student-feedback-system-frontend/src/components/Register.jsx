/* /*import React from "react";

export default function Register ()  {
  return (
    <div className="register">
      <h1>Register</h1>
    </div>
    );
    }; */



import React, { useState } from 'react';
import "../styles/Register.css";
import { useNavigate } from 'react-router-dom';
import api from '../api';
const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const navigate = useNavigate();
  const handleRegister = async (e) => {
    e.preventDefault();
    if (password !== confirm) return alert('Passwords do not match');
    try {
      await api.post('/register', { username, email, password });
      navigate('/login');
    } catch (err) {
      alert('Registration failed');
    }
  };
  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h2>Register</h2>
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Username" />
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
        <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Confirm Password" />
        <button type="submit">Register</button>
      </form>
    </div>
  );
  
};
export default Register;
