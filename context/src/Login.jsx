import React, { useState } from "react";
import "./css/login.css";

const Login = () => {
  const [login, setLogin] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handelsubmit = (e) => {
    e.preventDefault();
    const result = JSON.parse(localStorage.getItem("user"));

    if (!result) {
      alert("Sign up first");
      return;
    } else if (
      result.name === login.name &&
      result.email === login.email &&
      result.password === login.password
    ) {
      alert("Login successful");
      localStorage.setItem("token", "login");
      window.location.reload();
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <form className="login-form" onSubmit={handelsubmit}>
      <input
        type="text"
        placeholder="Name"
        value={login.name}
        onChange={(e) => setLogin({ ...login, name: e.target.value })}
        className="login-input"
      />

      <input
        type="text"
        placeholder="Email"
        value={login.email}
        onChange={(e) => setLogin({ ...login, email: e.target.value })}
        className="login-input"
      />

      <input
        type="password"
        placeholder="Password"
        value={login.password}
        onChange={(e) => setLogin({ ...login, password: e.target.value })}
        className="login-input"
      />

      <button type="submit" className="login-button">
        Login
      </button>
    </form>
  );
};

export default Login;
