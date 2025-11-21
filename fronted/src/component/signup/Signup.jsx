import React, { useState } from 'react';
import axios from 'axios';

function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:2000/signup', {
        username,
        password,
        email,
      });
        // On success, redirect to dashboard app
      window.location.href = `http://localhost:5174/`;
      setMessage(res.data.message);
    } catch (error) {
      setMessage(error.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className='container'>
      <div className='row'>
        <h2>Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="email">Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              className="border border-b-amber-500"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <br />
          <div>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              className="border border-b-amber-500"
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <br />
          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              className="border border-b-amber-500"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <br />
          <button className="bg-red-500 p-2 text-white rounded" type="submit">Sign Up</button>
        </form>
        <p className="mt-2 text-green-700">{message}</p>
        <p>Already have an account? <a href="/login">Log In</a></p>
      </div>
    </div>
  );
}

export default Signup;
