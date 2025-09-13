import { Link } from "react-router-dom";

export default function CardInfo({ title, desc}) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
}
