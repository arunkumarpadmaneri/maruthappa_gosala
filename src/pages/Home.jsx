import ProductCard from "../components/ProductCard";
import CardInfo from "../components/CardInfo";
import Testimonials from "../components/Testimonials";

export default function Home() {
  return (
    <div className="home">
      <section className="hero">
        <h1>Pure & Sacred Traditional Products</h1>
        <p>Authentic cow ghee, holy ash (viboothi), and gomuthra arc prepared with devotion following ancient traditions for spiritual and wellness purposes.</p>
        
        <div className="card-info-group">
        <CardInfo
          title="100% Pure"
          desc="Made from desi cow milk and traditional methods without any additives"
        />
        <CardInfo
          title="Spiritual Purity"
          desc="Prepared with devotion and mantras following ancient Vedic traditions"
        />
        <CardInfo
          title="Authentic Quality"
          desc="Traditional preparation methods passed down through generations"
        />
      </div>
      </section>

      <section className="products">
        <ProductCard
          title="Pure Cow Ghee"
          desc="Rich in nutrients, made with traditional methods."
          img="/ghee.jpg"
          link="/ghee"
        />
        <ProductCard
          title="Holy Vibuthi"
          desc="Prepared with devotion, for pooja and wellbeing."
          img="/vibuthi.jpg"
          link="/vibuthi"
        />
        <ProductCard
          title="Gomuthra Arc"
          desc="Helps remove toxins and purifies blood naturally."
          img="/arc.jpg"
          link="/arc"
        />        
      </section>
      <Testimonials />
</div>
  );
}
