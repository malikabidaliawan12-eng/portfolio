import QRCode from "qrcode";
import { profile } from "@/content/site";
import { LinkedInIcon, MailIcon, ThumbIcon } from "@/components/home/sections/Icons";

/** Teal block with the QR code, and the black panel with the yellow edge. */
export default async function BottomBar({ className = "" }: { className?: string }) {
  const qr = await QRCode.toString(profile.linkedin, {
    type: "svg",
    margin: 2,
    errorCorrectionLevel: "M",
  });

  return (
    <div className={`bar ${className}`}>
      <div className="bar-teal" />
      <a
        className="qr"
        href={profile.linkedin}
        target="_blank"
        rel="noreferrer"
        aria-label="Open my LinkedIn profile"
      >
        <span dangerouslySetInnerHTML={{ __html: qr }} />
      </a>
      <div className="bar-panel">
        <div className="handle">
          <a
            className="round"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a className="round" href={`mailto:${profile.email}`} aria-label="Email">
            <MailIcon />
          </a>
          <span>{profile.handle}</span>
        </div>
        <a className="work" href={`mailto:${profile.email}`}>
          <i>
            <ThumbIcon />
          </i>
          Let&rsquo;s Work
        </a>
      </div>
    </div>
  );
}
