import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { loginThunk } from "../../store/thunks/userThunk";
import { Input } from "../../common/Input";

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    if (!email) {
      setErr("Email is required");
      return;
    }
    if (!password) {
      setErr("Password is required");
      return;
    }
    try {
      await dispatch(loginThunk({ email, password }));
      navigate("/courses");
    } catch (e) {
      setErr(e.message || "Login error");
    }
  };

  return (
    <section>
      <h2>Login</h2>
      <form onSubmit={onSubmit}>
        <Input
          labelText="Email"
          placeholderText="Input text"
          onChange={(e) => setEmail(e.target.value)}
          data-testid="email"
        />
        <Input
          labelText="Password"
          placeholderText="Input text"
          onChange={(e) => setPassword(e.target.value)}
          data-testid="password"
        />
        {err && <div style={{ color: "red" }}>{err}</div>}
        <button type="submit" data-testid="loginBtn">
          LOGIN
        </button>
      </form>
      <p>
        If you don't have an account you may{" "}
        <Link to="/registration">Registration</Link>
      </p>
    </section>
  );
};
