export default function Testimonials() {
  const testimonials = [
    { name: "Ravi Kumar", message: "The ghee is pure and fresh! Loved the quality and delivery service." },
    { name: "Meena S", message: "Vibuthi from Maruthappa Gosalai is very authentic and sacred." },
    { name: "Anand P", message: "Highly recommend their products. Amazing taste and purity." }
  ];

  return (
    <section className="testimonials">
      <h2>What Our Customers Say</h2>
      <div className="testimonials-container">
        {testimonials.map((t, index) => (
          <div key={index} className="testimonial-card">
            <p>"{t.message}"</p>
            <h4>- {t.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}
