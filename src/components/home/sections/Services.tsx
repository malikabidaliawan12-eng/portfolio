import { ArrowIcon } from "./Icons";

export type ServicesContent = {
  title: string;
  items: string[];
};

export default function Services({ title, items }: ServicesContent) {
  return (
    <section id="services" className="panel">
      <h2 className="pill">{title}</h2>
      <ul className="card square arrows">
        {items.map((s) => (
          <li key={s}>
            <ArrowIcon />
            {s}
          </li>
        ))}
      </ul>
    </section>
  );
}
