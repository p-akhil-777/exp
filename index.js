// App.js
import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
} from "react-router-dom";

function Home() {
  return (
    <div>
      <h2>Welcome to Employee Management System</h2>
      <p>This is the home page.</p>
    </div>
  );
}

function Register() {
  return (
    <div>
      <h2>Employee Registration</h2>

      <form>
        <label>Name:</label><br />
        <input type="text" placeholder="Enter name" /><br /><br />

        <label>Email:</label><br />
        <input type="email" placeholder="Enter email" /><br /><br />

        <label>Password:</label><br />
        <input type="password" placeholder="Enter password" /><br /><br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

function Login() {
  return (
    <div>
      <h2>Employee Login</h2>

      <form>
        <label>Email:</label><br />
        <input type="email" placeholder="Enter email" /><br /><br />

        <label>Password:</label><br />
        <input type="password" placeholder="Enter password" /><br /><br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h2>Contact Page</h2>
      <p>Email: employee@gmail.com</p>
      <p>Phone: 9876543210</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h2>About Page</h2>
      <p>
        Employee Management System is used to manage employee details,
        registration, and login information.
      </p>
    </div>
  );
}

function Navbar() {
  return (
    <nav style={{ marginBottom: "20px" }}>
      <Link to="/">Home</Link> |{" "}
      <Link to="/register">Register</Link> |{" "}
      <Link to="/login">Login</Link> |{" "}
      <Link to="/contact">Contact</Link> |{" "}
      <Link to="/about">About</Link>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>Employee Management System</h1>

        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;