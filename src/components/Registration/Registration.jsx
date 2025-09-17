import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { registerThunk } from "../../store/thunks/userThunk";
import { Input } from "../../common/Input";

export const Registration = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (e) => {
    e.preventDefault();
    setErr("");
    if (!name) {
      setErr("Name is required");
      return;
    }
    if (!email) {
      setErr("Email is required");
      return;
    }
    if (!password) {
      setErr("Password is required");
      return;
    }
    try {
      await dispatch(registerThunk({ name, email, password }));
      navigate("/login");
    } catch (e) {
      setErr(e.message || "Registration error");
    }
  };

  return (
    <section>
      <h2>Registration</h2>
      <form onSubmit={onSubmit}>
        <Input
          labelText="Name"
          placeholderText="Input text"
          onChange={(e) => setName(e.target.value)}
          data-testid="name"
        />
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
        <button type="submit" data-testid="registerBtn">
          LOGIN
        </button>
      </form>
      <p>
        If you have an account you may <Link to="/login">Login</Link>
      </p>
    </section>
  );
};
