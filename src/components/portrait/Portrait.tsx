import Image from "next/image";
import { profile } from "@/content/site";

/** Cutout photo with the yellow silhouette behind it. */
export default function Portrait({
  className = "",
  main = false,
}: {
  className?: string;
  main?: boolean;
}) {
  const sizes = "(max-width: 900px) 100vw, 50vw";
  return (
    <div className={`portrait ${className}`}>
      <Image
        src="/images/home/portrait-outline.png"
        alt=""
        fill
        sizes={sizes}
        preload={main}
        className="portrait-shadow"
      />
      <Image
        src="/images/home/portrait.png"
        alt={main ? `Portrait of ${profile.name}` : ""}
        fill
        sizes={sizes}
        preload={main}
      />
    </div>
  );
}
