// export default function Ghee() {
//   const phoneNumber = "919445906895"; // WhatsApp number
//   const message = encodeURIComponent("I want to order Pure Cow Ghee (₹800/litre). My details:");

//   return (
//     <div className="product-page">
//       <h1>Pure Cow Ghee</h1>
//       <p>100% natural, produced at Maruthappa Gosalai.</p>
//       <p><strong>Price: ₹800 / litre</strong></p>

//       <div className="qr-box">
//         <h3>Scan & Pay</h3>
//         <img src="/ghee-upi-qr.png" alt="UPI QR Code" />
//         <p>After payment, click below to send order details:</p>
//         <a
//           className="whatsapp-btn"
//           href={`https://wa.me/${phoneNumber}?text=${message}`}
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Send Order on WhatsApp
//         </a>
//       </div>
//     </div>
//   );
// }
import "../App.css";

export default function GheeInfo() {
  return (
    <div className="product-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Pure Cow Ghee</h1>
          <p>Hand-churned, natural, and made with love from our Gosalai 🐄</p>
        </div>
        <img src="/gheepreptr.png" alt="Pure Cow Ghee" className="hero-img" />
      </section>
      {/* Benefits Section */}
    {/* Benefits Section */}
    <section className="benefits">
      <h2>✨ Health Benefits</h2>
      <div className="benefit-cards">
        <div className="benefit-card">
          <span className="icon">💪</span>
          <h3>Boosts Immunity</h3>
          <p>Strengthens your immune system and keeps you energetic.</p>
        </div>
        <div className="benefit-card">
          <span className="icon">🧠</span>
          <h3>Brain Power</h3>
          <p>Improves memory, focus, and overall brain health.</p>
        </div>
        <div className="benefit-card">
          <span className="icon">✨</span>
          <h3>Glowing Skin</h3>
          <p>Nourishes the skin naturally for a youthful glow.</p>
        </div>
        <div className="benefit-card">
          <span className="icon">🦴</span>
          <h3>Strong Joints</h3>
          <p>Lubricates joints and supports healthy bones.</p>
        </div>
      </div>
    </section>

      {/* Usage Section */}
      {/* <section className="usage">
        <h2>🍴 How to Use</h2>
        <p>
          Add one spoon of pure ghee to your daily meals – on rice, chapati, or even
          in sweets. Perfect for cooking, rituals, and Ayurvedic remedies.
        </p>
      </section> */}

      {/* Preparation Video */}
      {/* <section className="video">
        <h2>🎥 Watch How We Prepare</h2>
        <div className="video-frame">
          <iframe
            width="560"
            height="315"
            src="https://www.youtube.com/embed/YOUR_VIDEO_ID"
            title="Product Preparation"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section> */}

      {/* Payment Section */}
      <section className="payment">
        <h2>💰 Order Now</h2>
        <div className="qr-box">
          <img src="/ghee-upi-qr.png" alt="UPI QR for Ghee" />
          <p>Scan & Pay via UPI</p>
          <a
            className="whatsapp-btn"
            href="https://wa.me/919876543210?text=I%20want%20to%20order%20Ghee"
            target="_blank"
            rel="noopener noreferrer"
          >
            Order via WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
