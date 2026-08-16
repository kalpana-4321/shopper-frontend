import React, { useState } from "react";
import "./Css/LoginSignup.css";
import { useNavigate } from "react-router-dom";

export const LoginSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  
  const handlelogin = () => {
    if (!email || !password) {
      alert("Please fill all required fields");
      return;
    }
    const user = fetch("https://backend-nz1l.onrender.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ name, email, password }),
    })
      .then((res) => res.json())
      .then((res) => {
        if(res.success !== true || !res.success){
          alert(res.message)
          return;
        }
        localStorage.setItem("nepbuy-userid", res.user._id);
        navigate('/')
      })
      .catch((error) => console.log(error));
  };

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button onClick={handlelogin}>Continue</button>
        {/* <p className="loginsignup-login">
          Already have an account? <span>Login here</span>
        </p> */}
        <div className="loginsignup-agree">
          <input type="checkbox" name="" id="" />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  );
};
