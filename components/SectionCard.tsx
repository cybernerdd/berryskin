import Link from "next/link";

type Props = {
  title: string;
  body?: string;
  href?: string;
};

export default function SectionCard({ title, body, href }: Props) {
  return (
    <article className="card">
      <h3>{title}</h3>
      {body ? <p className="small">{body}</p> : null}
      {href ? (
        <p className="small">
          <Link href={href}>Explore →</Link>
        </p>
      ) : null}
    </article>
  );
}
