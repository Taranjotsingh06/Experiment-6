import React, { useState } from "react";
import "./LoginForm.css";

const LoginForm = () => {
  const [data, setData] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  // ✅ Strict Email Validation
  const validateEmail = (email) => {
    if (email.includes(".com@") || email.includes(".in@")) {
      return false;
    }

    const regex = /^[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*@[a-zA-Z0-9-]+\.(com|in|[a-z]{2,})$/;
    return regex.test(email);
  };

  // ✅ Password Validation
  const validatePassword = (password) => {
    const regex = /^[A-Z](?=.*[0-9])(?=.*[!@#$%^&*]).{4,}$/;
    return regex.test(password);
  };

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};

    // Email check
    if (!validateEmail(data.email)) {
      newErrors.email =
        "Invalid Email! Must contain @ and valid domain (.com/.in)";
    }

    // Password check
    if (!validatePassword(data.password)) {
      newErrors.password =
        "Password must start with capital, include number, special char, min 5 chars";
    }

    setErrors(newErrors);

    // ✅ If no errors
    if (Object.keys(newErrors).length === 0) {
      alert("Form Submitted Successfully ✅");

      // Clear form
      setData({
        email: "",
        password: ""
      });
    }
  };

  const handleClear = () => {
    setData({
      email: "",
      password: ""
    });
    setErrors({});
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Client-Side Validation Form</h2>

      {/* Email */}
      <div>
        <label>Email:</label>
        <input
          type="text"
          name="email"
          value={data.email}
          onChange={handleChange}
          placeholder="Enter email"
        />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      {/* Password */}
      <div>
        <label>Password:</label>
        <input
          type="password"
          name="password"
          value={data.password}
          onChange={handleChange}
          placeholder="Enter password"
        />
        {errors.password && <p className="error">{errors.password}</p>}
      </div>

      {/* Buttons */}
      <div className="btns">
        <button type="submit">Submit</button>
        <button type="button" onClick={handleClear}>
          Clear
        </button>
      </div>
    </form>
  );
};

export default LoginForm;