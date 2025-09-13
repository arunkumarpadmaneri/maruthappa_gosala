export default function Arc() {
  const phoneNumber = "919445906895";
  const message = encodeURIComponent("I want to order Holy Vibuthi. My details:");

  return (
    
  <div className="product-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Gomuthra Arc</h1>
          <p>Helps remove toxins and purifies blood naturally.</p>
        </div>
        <div>
        </div>

      </section>
      {/* Benefits Section */}
    {/* Benefits Section */}
    <section className="benefits">
      <h2>✨ Benefits</h2>
      <div className="benefit-cards">
        <div className="benefit-card">
          <span class="icon">🛡️</span>
          <h3>Detoxification & Immunity</h3>
          <p>Helps remove toxins (Ama) from the body.Acts as a natural immune booster and supports general health.</p>
        </div>
        <div className="benefit-card">
          <span class="icon">🌀</span>
          <h3>Digestive Support</h3>
          <p>Improves appetite and digestion.
            Helps in reducing bloating, indigestion, and constipation.
            Supports liver function and promotes metabolism.</p>
        </div>
        <div className="benefit-card">
          <span class="icon">🩸</span>
          <h3>Diabetes & Metabolism Support</h3>
          <p>May help in balancing blood sugar levels (as per Ayurveda).Supports healthy weight management by improving fat metabolism.</p>
        </div>
        <div className="benefit-card">
          <span class="icon">🫁</span> 
          <h3>Respiratory Health</h3>
          <p>Traditionally, it has been used to relieve cough, cold, and asthma symptoms.</p>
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
      <section className="payment">
        <h2>💰 Order Now</h2>
        <div className="qr-box">
          <img src="/ghee-upi-qr.png" alt="UPI QR for Ghee" />
          <p>Scan & Pay via UPI</p>
          <a
            className="whatsapp-btn"
            href="https://wa.me/919876543210?text=I%20want%20to%20order%20Gomuthra Ark"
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
