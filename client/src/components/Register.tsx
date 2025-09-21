import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

interface Login {
  email: string;
  password: string;
}

export default function Register() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email || !password) {
      setError("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const user: Login = {
      email: email,
      password: password,
    };
    dispatch({
      type: "login",
      payload: user,
    });
    navigate("/login");
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "300px",
          margin: "100px auto",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Register</h2>

        <label
          htmlFor="email"
          style={{ display: "block", marginBottom: "5px" }}
        >
          Your email
        </label>
        <input
          onChange={handleChange}
          type="email"
          name="email"
          id="email"
          placeholder="Nhập email.."
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <div>{error}</div>

        <label
          htmlFor="password"
          style={{ display: "block", marginBottom: "5px" }}
        >
          Password
        </label>
        <input
          onChange={handleChange}
          placeholder="Nhập password.."
          type="password"
          id="password"
          name="password"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
        <div>{error}</div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Login an account
        </button>
      </form>
    </div>
  );
}
