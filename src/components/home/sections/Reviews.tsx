import { profile } from "@/content/site";
import { VerifiedIcon } from "./Icons";

export type ReviewsContent = {
  title: string;
  items: { quote: string; name: string; role: string }[];
  invite: string;
  inviteButton: string;
};

export default function Reviews({ title, items, invite, inviteButton }: ReviewsContent) {
  return (
    <section id="reviews" className="reviews">
      <div className="wrap">
        <h2 className="pill">{title}</h2>
        {items.length > 0 ? (
          <ul className="review-list">
            {items.map((r) => (
              <li className="card" key={r.name}>
                <blockquote>{r.quote}</blockquote>
                <p>
                  <strong>{r.name}</strong>
                  {r.role}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="card invite">
            <VerifiedIcon />
            <p>{invite}</p>
            <a className="button" href={profile.linkedin} target="_blank" rel="noreferrer">
              {inviteButton}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
