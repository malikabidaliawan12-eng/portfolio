import BottomBar from "@/components/bottom-bar/BottomBar";
import Portrait from "@/components/portrait/Portrait";
import { profile } from "@/content/site";
import { ArrowIcon } from "./Icons";

export type ContactContent = {
  title: string;
  lead: string;
};

export default function Contact({ title, lead }: ContactContent) {
  return (
    <section id="contact" className="contact">
      <div className="camo camo-hero" />
      <div className="wrap">
        <h2 className="pill">{title}</h2>
        <p className="lead">{lead}</p>
        <ul className="card square arrows contact-list">
          <li>
            <ArrowIcon />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <ArrowIcon />
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              linkedin.com/in/{profile.handle}
            </a>
          </li>
          <li>
            <ArrowIcon />
            <a href={profile.pinterest} target="_blank" rel="noreferrer">
              pinterest.com/malikabid
            </a>
          </li>
          <li>
            <ArrowIcon />
            {profile.location}
          </li>
        </ul>
      </div>
      <Portrait className="hero-portrait" />
      <BottomBar />
    </section>
  );
}
