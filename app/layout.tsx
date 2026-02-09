import Header from "./components/Header";
import Footer from "./components/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#f0f4f8",
        }}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
