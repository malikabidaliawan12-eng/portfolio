import BottomBar from "@/components/bottom-bar/BottomBar";
import Portrait from "@/components/portrait/Portrait";
import { profile } from "@/content/site";
import { VerifiedIcon } from "./Icons";

export type HeroContent = {
  badge: string;
  title: string;
  intro: string;
  stats: { value: string; label: string }[];
};

export default function Hero({ badge, title, intro, stats }: HeroContent) {
  return (
    <section id="home" className="hero">
      <div className="camo camo-hero" />
      <div className="wrap hero-copy">
        <h1>
          <span className="sr-only">{profile.name}: </span>
          <span className="explore">{badge}</span>{" "}
          <span className="wordmark">{title}</span>
        </h1>
        <div className="card intro">
          <VerifiedIcon />
          <p>
            <strong>I&rsquo;m {profile.name}.</strong> {intro}
          </p>
        </div>
        <ul className="stats">
          {stats.map((s) => (
            <li key={s.label}>
              <b>
                {s.value}
                <i>+</i>
              </b>{" "}
              {s.label}
            </li>
          ))}
        </ul>
      </div>
      <Portrait className="hero-portrait" main />
      <BottomBar />
    </section>
  );
}
