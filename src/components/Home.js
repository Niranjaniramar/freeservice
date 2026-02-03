import { useNavigate } from "react-router-dom";

function Home() {
  // ✅ ESSENTIAL: define navigate
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>SevaSphere</h1>

        <p style={styles.tagline}>
          Helping people find free food, shelter, medical and financial support
        </p>

        {/* ✅ ESSENTIAL: button group wrapper */}
        <div style={styles.buttonGroup}>
          <button
            style={styles.loginBtn}
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            style={styles.registerBtn}
            onClick={() => navigate("/register")}
          >
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    background: "#ffffff",
    padding: "40px",
    borderRadius: "15px",
    width: "420px",
    textAlign: "center",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
  },
  title: {
    fontSize: "28px",
    marginBottom: "10px",
    color: "#2c5364",
  },
  tagline: {
    fontSize: "15px",
    color: "#555",
    marginBottom: "30px",
  },
  buttonGroup: {
    display: "flex",
    gap: "15px",
    justifyContent: "center",
  },
  loginBtn: {
    padding: "12px 25px",
    border: "none",
    borderRadius: "8px",
    background: "#2c5364",
    color: "#fff",
    cursor: "pointer",
    fontSize: "16px",
  },
  registerBtn: {
    padding: "12px 25px",
    border: "2px solid #2c5364",
    borderRadius: "8px",
    background: "#fff",
    color: "#2c5364",
    cursor: "pointer",
    fontSize: "16px",
  },
};

export default Home;
