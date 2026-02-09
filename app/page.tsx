import CollegeCard from "./components/CollegeCard";

export default function HomePage() {
  return (
    <main style={{ backgroundColor: "#f0f4f8" }}>
      {/* COLLEGE SECTION */}
      <section
  style={{
    minHeight: "80vh",
    padding: "40px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: "url('/bg.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundColor: "rgba(0,0,0,0.4)",
    backgroundBlendMode: "overlay",

  }}
>
  {/* BOLD LINE */}
  <h1
    style={{
      textAlign: "center",
      fontWeight: "bold",
      marginBottom: "40px",
      color: "white",
    }}
  >
    College Hunt helps students quickly check college admission status
  </h1>

  {/* CARD CONTAINER */}
  <div
    style={{
      display: "flex",
      gap: "30px",
      justifyContent: "center",
      flexWrap: "wrap",
    }}
  >
    <CollegeCard
      name="Manipal University Jaipur"
      department="Department of Computer Science"
      status="Admission Open"
      color="green"
    />

    <CollegeCard
      name="Presidency University"
      department="Department of Information Science"
      status="Admission Closed"
      color="red"
    />

    <CollegeCard
      name="Jain Engineering College"
      department="Department of AI & ML"
      status="Admission Closing Soon"
      color="orange"
    />
  </div>
</section>

       {/* ABOUT SECTION */}
      <section
  id="about"
  style={{
    backgroundColor: "white",
    padding: "80px 20px",
    minHeight: "60vh",  
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  }}
>
  <div style={{ maxWidth: "700px", textAlign: "center" }}>
    <h1>About College Hunt</h1>
    <p style={{ marginTop: "20px", lineHeight: "1.6" }}>
      College Hunt is a simple web application built using Next.js App Router.
      It helps students check college admission status using Client and Server Components.
    </p>
  </div>
</section>
</main>
  );
}

