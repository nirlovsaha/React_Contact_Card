import React from "react";

function Header() {
  return (
    <header style={styles.header}>
      <h1>React Contact Cards</h1>
      <p style={styles.subtitle}>
        Create and view contact cards dynamically in one page
      </p>
    </header>
  );
}

const styles = {
  header: {
    color: "white",
    padding: "20px",
  },
  subtitle: {
    fontSize: "1rem",
    opacity: "0.9",
  },
};

export default Header;
