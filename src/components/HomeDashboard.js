import { useNavigate } from "react-router-dom";

function HomeDashboard() {
  const navigate = useNavigate(); // ✅ inside component

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>SevaSphere</h1>

      <p style={styles.quote}>
        “Service to humanity is service to God”
        <br />
        <span style={styles.tamil}>
          “மனிதர்களுக்கு செய்யும் சேவை, இறைவனுக்குச் செய்யும் சேவையாகும்”
        </span>
      </p>

      <div style={styles.cardGrid}>
        {/* FOOD */}
        <div
          style={styles.card}
          onClick={() => navigate("/food")}
        >
          🍽
          <p>Food</p>
          <span style={styles.tamil}>உணவு</span>
        </div>

        {/* SHELTER */}
        <div style={styles.card}>
          🏠
          <p>Shelter</p>
          <span style={styles.tamil}>தங்குமிடம்</span>
        </div>

        {/* MEDICAL */}
        <div style={styles.card}>
          🏥
          <p>Medical Centre</p>
          <span style={styles.tamil}>மருத்துவ சேவை</span>
        </div>

        {/* FINANCE */}
        <div style={styles.card}>
          💰
          <p>Finance</p>
          <span style={styles.tamil}>நிதி உதவி</span>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    color: "#fff",
    textAlign: "center",
    padding: "40px",
  },
  title: {
    fontSize: "36px",
    marginBottom: "20px",
  },
  quote: {
    fontSize: "18px",
    marginBottom: "40px",
  },
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    maxWidth: "600px",
    margin: "0 auto",
  },
  card: {
    background: "#ffffff",
    color: "#2c5364",
    borderRadius: "15px",
    padding: "30px",
    fontSize: "22px",
    cursor: "pointer",
  },
  tamil: {
    display: "block",
    fontSize: "14px",
    marginTop: "5px",
  },
};

export default HomeDashboard;
