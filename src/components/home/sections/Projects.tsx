import Image from "next/image";
import Portrait from "@/components/portrait/Portrait";
import { profile } from "@/content/site";

type Layout = "wide" | "screens";

export type ProjectsContent = {
  title: string;
  /** Text of the link to the full collection. */
  more: string;
  groups: {
    title: string;
    layout?: Layout;
    tiles: { title: string; image: string; href?: string }[];
  }[];
};

function tileSizes(layout?: Layout) {
  if (layout === "screens") return "(max-width: 700px) 90vw, 590px";
  if (layout === "wide") return "(max-width: 700px) 90vw, 390px";
  return "(max-width: 700px) 45vw, 290px";
}

export default function Projects({ title, more, groups }: ProjectsContent) {
  return (
    <section id="projects" className="projects">
      <div className="camo camo-projects" />
      <div className="wrap">
        <h2 className="pill">{title}</h2>
        <p className="more">
          <a href={profile.pinterest} target="_blank" rel="noreferrer">
            {more}
          </a>
        </p>
        {groups.map((group) => (
          <div className="group" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="card frame" data-count={group.tiles.length} data-layout={group.layout}>
              {group.tiles.map((tile) => (
                <li className="tile" key={tile.title}>
                  <a href={tile.href ?? tile.image} target="_blank" rel="noreferrer">
                    <Image src={tile.image} alt={tile.title} fill sizes={tileSizes(group.layout)} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Portrait className="projects-portrait" />
    </section>
  );
}
