import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

interface Login {
  email: string;
  password: string;
}

export default function Login() {
  const user = useSelector((state: any) => state); 
  const [form, setForm] = useState<Login>({ email: "", password: "" });
  const dispatch = useDispatch();

  useEffect(() => {
    if (user) {
      setForm({
        email: user.email || "",
        password: user.password || "",
      });
    }
  }, [user]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.email || !form.password) {
      alert("Vui lòng nhập đầy đủ email và password!");
      return;
    }

    dispatch({
      type: "login",
      payload: form,
    });

    console.log("Tài khoản mà bạn đăng nhập:", form);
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
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Login</h2>

        <label htmlFor="email">Your email</label>
        <input
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
          type="email"
          name="email"
          id="email"
          placeholder="Nhập email.."
          value={form.email}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        <label htmlFor="password">Password</label>
        <input
          onChange={(e) =>
            setForm({ ...form, [e.target.name]: e.target.value })
          }
          type="password"
          name="password"
          id="password"
          placeholder="Nhập password.."
          value={form.password}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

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
