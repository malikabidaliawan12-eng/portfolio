import Image from "next/image";
import { ArrowIcon } from "./Icons";

export type WebsitesContent = {
  title: string;
  /** Line under the title saying these sites are my design work. */
  lead: string;
  /** Small label on every card, e.g. "Designed by me". */
  badge: string;
  /** Text of the link that opens the live site. */
  visit: string;
  items: { name: string; url: string; type: string; image: string }[];
};

/** "https://www.site.com/" -> "site.com" */
function domain(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
}

export default function Websites({ title, lead, badge, visit, items }: WebsitesContent) {
  return (
    <section id="websites" className="websites">
      <div className="wrap">
        <h2 className="pill">{title}</h2>
        <p className="websites-lead">{lead}</p>
        <ul className="site-list">
          {items.map((site) => (
            <li className="card site" key={site.url}>
              <a href={site.url} target="_blank" rel="noreferrer">
                <div className="browser">
                  <div className="browser-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{domain(site.url)}</span>
                  </div>
                  <div className="browser-shot">
                    <Image
                      src={site.image}
                      alt={`${site.name} home page`}
                      fill
                      sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 390px"
                    />
                  </div>
                </div>
                <div className="site-info">
                  <span className="site-badge">{badge}</span>
                  <h3>{site.name}</h3>
                  <p>{site.type}</p>
                  <span className="site-visit">
                    {visit} {domain(site.url)}
                    <ArrowIcon />
                  </span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
