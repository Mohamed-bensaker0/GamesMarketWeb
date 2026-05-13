import { useState } from "react";

function Register({ onRegister, goToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (name.length < 2 || !email.includes("@") || password.length < 4) {
      setError("Please fill in all fields correctly");
      return;
    }
    onRegister(name, email);
  }

  return (
    <div className="container">
      <form className="form-card" onSubmit={handleSubmit}>
        <h2>Create account</h2>
        <input
          type="text"
          placeholder="Username"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <div className="error">{error}</div>}
        <button className="btn" type="submit">
          Sign up
        </button>
        <div className="switch">
          Already have an account? <span onClick={goToLogin}>Log in</span>
        </div>
      </form>
    </div>
  );
}

export default Register;
