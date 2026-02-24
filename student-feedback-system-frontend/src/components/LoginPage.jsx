import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css"; // CSS file

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const tempEmail = "student@example.com";
    const tempPassword = "student123";

    if (email === tempEmail && password === tempPassword) {
      navigate("/dashboard");
    } else {
      alert("Invalid credentials. Try student@example.com / student123");
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <h2 className="login-title">Login</h2>
        <input
          type="email"
          className="login-input"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          className="login-input"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button type="submit" className="login-button">
          Login
        </button>
        
      </form>
    </div>
  );
};

export default Login;





// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
 
// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();
 
//   const handleLogin = (e) => {
//     e.preventDefault();
//     const tempEmail = "admin@example.com";
//     const tempPassword = "admin123";
 
//     if (email === tempEmail && password === tempPassword) {
//       navigate("/dashboard");
//     } else {
//       alert("Invalid credentials. Try admin@example.com / admin123");
//     }
//   };
 
//   return (
// <form onSubmit={handleLogin}>
// <input
//         type="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Email"
//         required
//       />
// <input
//         type="password"
//         value={password}
//         onChange={(e) => setPassword(e.target.value)}
//         placeholder="Password"
//         required
//       />
// <button type="submit">Login</button>
// </form>
//   );
// };
 
// export default Login;


// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import api from '../api';
 
// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post('/login', { email, password });
//       navigate('/dashboard');
//     } catch (err) {
//       alert('Login failed');
//     }
//   };
//   return (
//     <form onSubmit={handleLogin}>
//       <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
//       <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" />
//       <button type="submit">Login</button>
//     </form>
//   );
// };
// export default Login;
