import Link from "next/link";

type GenericPageProps = {
  title: string;
  intro: string;
  items?: string[];
};

export default function GenericPage({ title, intro, items = [] }: GenericPageProps) {
  return (
    <section className="section">
      <div className="container">
        <div className="card">
          <h1>{title}</h1>
          <p>{intro}</p>
          {items.length > 0 ? (
            <ul className="route-list">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
          <div className="cta-row">
            <Link className="btn btn-primary" href="/shop/all-products">
              Shop Products
            </Link>
            <Link className="btn btn-secondary" href="/skin-quiz">
              Take Skin Quiz
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
