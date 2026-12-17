export type ToolsContent = {
  title: string;
  /** level: 0 to 100 */
  items: { name: string; level: number }[];
};

export default function Tools({ title, items }: ToolsContent) {
  return (
    <section className="panel">
      <h2 className="pill">{title}</h2>
      <ul className="card square tools">
        {items.map((t) => (
          <li key={t.name}>
            {t.name}
            <div className="meter">
              <div className="track">
                <div style={{ width: `${t.level}%` }} />
              </div>
              <span>{t.level}%</span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
