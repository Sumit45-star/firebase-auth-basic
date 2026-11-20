// ============================================
// Home (Public)
// ============================================
// Public welcome page. Anyone can open this route.

const Home = () => {
  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "50px auto",
        padding: "20px",
        textAlign: "center",
      }}
    >
      <h2>Welcome to Home Page</h2>
      <p style={{ marginTop: "15px" }}>
        Use the navbar to Login, Register, or open Dashboard and Profile after
        you sign in.
      </p>
    </div>
  );
};

export default Home;
