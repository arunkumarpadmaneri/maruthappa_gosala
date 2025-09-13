export default function Vibuthi() {
  const phoneNumber = "919445906895";
  const message = encodeURIComponent("I want to order Holy Vibuthi. My details:");

  return (
    
  <div className="product-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>Viboothi</h1>
          <p>Prepared with devotion, for pooja and wellbeing.</p>
        </div>
        <div>
          <img src="/collectcowdung.png" alt="Pure Cow Ghee" className="hero-img" />
          <img src="/dryingcowdung.png" alt="Pure Cow Ghee" className="hero-img" />
          <img src="/firecowdung.png" alt="Pure Cow Ghee" className="hero-img" />
          <img src="/collectingash.png" alt="Pure Cow Ghee" className="hero-img" />
        </div>

      </section>
      {/* Benefits Section */}
    {/* Benefits Section */}
    <section className="benefits">
      <h2>✨ Benefits</h2>
      <div className="benefit-cards">
        <div className="benefit-card">
          <i className="fas fa-shield-alt"></i>
          <h3>Spiritual Growth</h3>
          <p>Purify your mind and body, and connect with the divine.</p>
        </div>
        <div className="benefit-card">
          <h3>Protection</h3>
          <p>Ward off negative energies and evil influences.</p>
        </div>
        <div className="benefit-card">
          <span className="icon">✨</span>
          <h3>Healing Properties</h3>
          <p>Antibacterial and anti-inflammatory Properties for physical well-being</p>
        </div>
        <div className="benefit-card">
          <span className="icon">🦴</span>
          <h3>Mental Clarity</h3>
          <p>Enhance focus, concentration,and mental peace .</p>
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
            href="https://wa.me/919876543210?text=I%20want%20to%20order%20Vibuthi"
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
