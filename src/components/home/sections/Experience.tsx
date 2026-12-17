export type ExperienceContent = {
  title: string;
  items: { place: string; role: string; dates: string }[];
};

export default function Experience({ title, items }: ExperienceContent) {
  return (
    <section className="panel">
      <h2 className="pill">{title}</h2>
      <ul className="card cells">
        {items.map((e) => (
          <li key={e.place}>
            <h3>{e.place}</h3>
            <p>{e.role}</p>
            <p className="dates">{e.dates}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
