export type AboutContent = {
  title: string;
  paragraphs: string[];
};

export default function About({ title, paragraphs }: AboutContent) {
  return (
    <section className="panel">
      <h2 className="pill">{title}</h2>
      <div className="prose">
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
    </section>
  );
}
