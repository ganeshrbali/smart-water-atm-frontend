import React, { useState } from "react";
import productImage from "./assets/product.jpeg";

export default function WaterATMWebsite() {
  const [showInstallation, setShowInstallation] = useState(false);
  const [form, setForm] = useState({ name: "", email:"", phone: "", address: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await fetch("https://smart-water-atm-backend.onrender.com/api/install-request", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await response.json();

    alert(data.message);

    setForm({
      name: "",
      email:"",
      phone: "",
      address: "",
    });
  } catch (error) {
    alert("Backend connection failed");
    console.error(error);
  }
};

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#eef6ff", minHeight: "100vh", color: "#1f2937" }}>
      <section style={{ background: "linear-gradient(135deg, #0ea5e9, #2563eb)", color: "white", padding: "60px 40px", borderBottomLeftRadius: 30, borderBottomRightRadius: 30, boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 30, alignItems: "center", flexWrap: "wrap" }}>
          <div
            style={{
              flex: 1,
              minWidth: 300,
              paddingRight: 30,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <p style={{
                 letterSpacing: 6,
                 textTransform: "uppercase",
                 opacity: 0.95,
                 fontWeight: 800,
                 fontSize: 18,
                 marginBottom: 14,
                 textAlign: "left",
                 lineHeight: 1.4,
                }}
              >
                SPARK INNOVATORS
              </p>
            <h1
              style={{
              fontSize: 56,
              fontWeight: 800,
              margin: "6px 0 18px 0",
              lineHeight: 1.1,
              letterSpacing: 1.5,
            }}
          >
            SMART WATER ATM
          </h1>
            <p
              style={{
                fontSize: 20,
                lineHeight: 1.8,
                maxWidth: 620,
                marginTop: 8,
                marginBottom: 20,
                opacity: 0.95,
              }}
            >
              Smart, scalable, QR-enabled automated water dispensing solution built for public spaces,
              apartments, institutions, and city-wide deployment.
            </p>
            <button
              onClick={() => setShowInstallation(!showInstallation)}
              style={{ marginTop: 20, padding: "14px 24px", background: "white", color: "#2563eb", border: "none", borderRadius: 14, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 14px rgba(0,0,0,0.15)" }}
            >
              {showInstallation ? "Hide Installation Form" : "Get Installation"}
            </button>
          </div>

          <div style={{ background: "white", color: "#111827", padding: 24, borderRadius: 24, minWidth: 280, textAlign: "center", boxShadow: "0 10px 24px rgba(0,0,0,0.12)" }}>
            <h2 style={{ marginBottom: 16 }}>Scan & Pay</h2>
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=upi://pay?pa=7975671994@ibl&pn=Ganesh%20Bali"
              alt="QR Code"
              style={{ borderRadius: 12 }}
            />
            <p style={{ marginTop: 12 }}>UPI ID: 7975671994@ibl</p>
          </div>
        </div>
      </section>

      <section style={{ margin: 24, background: "black", borderRadius: 24, padding: 32, boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}>
        <h2 style={{ fontSize: 32, marginBottom: 20 }}>Our Product</h2>
        <img src={productImage} alt="Smart Water ATM" style={{ width: "100%", maxWidth: 800, display: "block", margin: "auto", borderRadius: 20, boxShadow: "0 6px 18px rgba(0,0,0,0.12)" }} />
      </section>

      <section style={{ margin: 24, background: "black", borderRadius: 24, padding: 32, boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}>
        <h2 style={{ fontSize: 32, marginBottom: 20 }}>How It Works</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 20 }}>
          {["Scan QR", "Enter Amount", "Payment Verification", "Automatic Dispensing"].map((step, index) => (
            <div key={index} style={{ padding: 24, background: "#f8fafc", borderRadius: 18, textAlign: "center", boxShadow: "0 3px 10px rgba(0,0,0,0.05)" }}>
              <div style={{ fontSize: 28, fontWeight: 700, color: "#2563eb" }}>0{index + 1}</div>
              <div style={{ marginTop: 10, fontWeight: 600 }}>{step}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ margin: 24, background: "black", borderRadius: 24, padding: 32, boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}>
        <h2 style={{ fontSize: 32, marginBottom: 20 }}>Business Benefits & Novelty</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 18 }}>
          {[
            "Single QR for flexible payments",
            "IoT cloud monitoring",
            "Low-cost scalable deployment",
            "Smart city ready infrastructure"
          ].map((item, i) => (
            <div key={i} style={{ padding: 20, borderRadius: 18, background: "#eff6ff", fontWeight: 600 }}>{item}</div>
          ))}
        </div>
      </section>

{showInstallation && (
  <section style={{ margin: 24, background: "#111827", borderRadius: 24, padding: 32, boxShadow: "0 6px 18px rgba(0,0,0,0.08)" }}>
    <h2 style={{ fontSize: 32, marginBottom: 20 }}>Installation Request</h2>

    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 16 }}>

      <input
        name="name"
        value={form.name}
        onChange={handleChange}
        placeholder="Customer Name"
        required
        style={{ padding: 14, borderRadius: 12, border: "1px solid #d1d5db" }}
      />

      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="Email Address"
        required
        style={{ padding: 14, borderRadius: 12, border: "1px solid #d1d5db" }}
      />

      <input
        name="phone"
        value={form.phone}
        onChange={handleChange}
        placeholder="Contact Number"
        required
        style={{ padding: 14, borderRadius: 12, border: "1px solid #d1d5db" }}
      />

      <textarea
        name="address"
        value={form.address}
        onChange={handleChange}
        placeholder="Installation Address"
        required
        style={{ padding: 14, borderRadius: 12, border: "1px solid #d1d5db", minHeight: 120 }}
      />

      <button
        type="submit"
        style={{
          padding: "14px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: 12,
          fontWeight: 700,
          cursor: "pointer"
        }}
      >
        Submit Request
      </button>

    </form>
  </section>
)}
      <footer style={{ margin: 24, background: "#111827", color: "white", borderRadius: 24, padding: 32 }}>
        <h2 style={{ fontSize: 28, marginBottom: 14 }}>Contact & Customer Support</h2>
        <p>Ganesh Bali: 7975671994</p>
        <p>Email: ganeshrbali@gmail.com</p>
        <p>Pavan Dalabanjan: 7795703501</p>
        <p>Hanamant Pujari: 7996698469 </p>
        <p>Nihal Ahmed Gachinmahal: 8660330684</p>
        <p style={{ marginTop: 8 }}>24/7 installation and support services available</p>
      </footer>
    </div>
  );
}
