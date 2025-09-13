import { Link } from "react-router-dom";

export default function ProductCard({ title, desc, img, link }) {
  return (
    <div className="card">
      <img src={img} alt={title} />
      <h3>{title}</h3>
      <p>{desc}</p>
      <Link to={link} className="btn">View & Buy</Link>
    </div>
  );
}
