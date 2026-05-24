import React, { useState } from "react";
import "./css/sign.css";

const Sign = () => {
  const [sign, setSign] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handelsubmit = (e) => {
    e.preventDefault();

    if (!sign.name || !sign.email || !sign.password) {
      alert("All fields are required");
      return;
    }

    alert("Sign up successful");
    localStorage.setItem("user", JSON.stringify(sign));

    setSign({
      name: "",
      email: "",
      password: "",
    });
  };

  return (
    <div>
      <form className="sign-form" onSubmit={handelsubmit}>
        <input
          type="text"
          placeholder="Name"
          value={sign.name}
          onChange={(e) => setSign({ ...sign, name: e.target.value })}
          className="sign-input"
        />

        <input
          type="text"
          placeholder="Email"
          value={sign.email}
          onChange={(e) => setSign({ ...sign, email: e.target.value })}
          className="sign-input"
        />

        <input
          type="text"
          placeholder="Password"
          value={sign.password}
          onChange={(e) => setSign({ ...sign, password: e.target.value })}
          className="sign-input"
        />

        <button type="submit" className="sign-btn">
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Sign;
