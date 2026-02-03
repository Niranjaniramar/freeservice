import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleLogin = () => {
    // ❌ validation
    if (!email || !password) {
      setError("❌ Please fill all the fields");
      setSuccess(false);
      return;

    }

    // ✅ success
    setError("");
    setSuccess(true);
    navigate("/home");
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2>Login</h2>

        <input
          type="text"
          placeholder="Email or Phone"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        {/* ❌ ERROR MESSAGE */}
        {error && <p style={styles.error}>{error}</p>}

        {/* ✅ SUCCESS MESSAGE */}
        {success && (
          <p style={styles.success}>✅ You have successfully logged in</p>
        )}

        <p style={styles.link} onClick={() => navigate("/register")}>
          New user? Register
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    width: "350px",
    textAlign: "center",
  },
  input: {
    width: "100%",
    padding: "10px",
    margin: "10px 0",
    borderRadius: "6px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#2c5364",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
  },
  error: {
    marginTop: "10px",
    color: "red",
    fontWeight: "bold",
  },
  success: {
    marginTop: "10px",
    color: "green",
    fontWeight: "bold",
  },
  link: {
    marginTop: "15px",
    color: "#2c5364",
    cursor: "pointer",
  },
};

export default Login;
