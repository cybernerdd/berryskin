import Link from "next/link";
import SectionCard from "@/components/SectionCard";

const routine = [
  ["1️⃣ Cleanse", "BerryClear Cleanser", "/product/berryclear-cleanser"],
  ["2️⃣ Treat", "BerryGlass Serum", "/product/berryglass-serum"],
  ["3️⃣ Hydrate", "BerryHydrate Moisturizer", "/product/berryhydrate-moisturizer"],
  ["4️⃣ Protect", "BerryDefence SPF", "/product/berrydefence-spf"]
] as const;

export default function HomePage() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="badge">Berries to Beyond</span>
            <h1>Fruit-Powered Korean Formula Skincare for Real Results</h1>
            <p>Brighten. Hydrate. Protect. Repair.</p>
            <div className="cta-row">
              <Link className="btn btn-primary" href="/bundles/glow-routine">
                Shop The Routine
              </Link>
              <Link className="btn btn-secondary" href="/skin-quiz">
                Take Skin Quiz
              </Link>
            </div>
          </div>
          <div className="card">
            <h3>Berry-First Formula Philosophy</h3>
            <p>
              Minimal, modern, and barrier-conscious skincare tailored for humid climates and real skin
              concerns.
            </p>
            <p className="kpi">● No fragrance ● No white cast ● Non-comedogenic focus</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>The Berry Routine</h2>
          <div className="grid cols-4">
            {routine.map(([step, name, href]) => (
              <SectionCard key={name} title={`${step} — ${name}`} href={href} />
            ))}
          </div>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/bundles/glow-routine">
              Shop Complete Routine
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Why BerrySkin Is Different</h2>
          <div className="grid cols-3">
            {[
              "🍓 Fruit Extract Complex",
              "🧪 Korean-Formula Science",
              "🛡 Barrier-First Skincare",
              "🌿 Fragrance-Free & Gentle",
              "☀ No White Cast SPF",
              "💧 Non-Comedogenic Formulas"
            ].map((item) => (
              <SectionCard key={item} title={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>Skin Problems We Solve</h2>
          <div className="grid cols-3">
            {[
              ["Hyperpigmentation", "/shop/by-concern"],
              ["Dull Skin", "/shop/by-concern"],
              ["Dehydration", "/shop/by-concern"],
              ["Barrier Damage", "/shop/by-concern"],
              ["Uneven Tone", "/shop/by-concern"],
              ["Sun Damage", "/shop/by-concern"]
            ].map(([title, href]) => (
              <SectionCard key={title} title={title} href={href} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid cols-2">
          <div className="card">
            <h2>Before / After & Testimonials</h2>
            <p>Real customer UGC, video snippets, and region-specific skin stories from Pakistan.</p>
          </div>
          <div className="card">
            <h2>Your Skin Deserves Science</h2>
            <ul className="route-list">
              <li><Link href="/ingredients/niacinamide">What is Niacinamide?</Link></li>
              <li><Link href="/blog/category/skin-science">Why SPF is Non-Negotiable</Link></li>
              <li><Link href="/blog/category/korean-skincare">Korean Skincare Routine Explained</Link></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container card">
          <h2>Ready to glow the berry way?</h2>
          <div className="cta-row">
            <Link className="btn btn-primary" href="/shop/all-products">
              Shop Now
            </Link>
            <Link className="btn btn-secondary" href="/skin-quiz">
              Take Skin Quiz
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
