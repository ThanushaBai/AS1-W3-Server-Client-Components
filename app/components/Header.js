import Link from "next/link";

export default function Header() {
  return (
    <header
      style={{
        padding: "15px 30px",
        backgroundColor: "#1e40af",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        color: "white",
      }}
    >
      <h2>College Hunt</h2>

      <nav style={{ display: "flex", gap: "20px" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          Home
        </Link>

        {/* Scrolls to About section */}
        <a href="#about" style={{ color: "white", textDecoration: "none" }}>
          About
        </a>

        <Link href="/login" style={{ color: "white", textDecoration: "none" }}>
          Login
        </Link>
      </nav>
    </header>
  );
}
