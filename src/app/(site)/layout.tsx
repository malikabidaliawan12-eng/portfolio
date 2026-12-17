import type { Metadata, Viewport } from "next";
import { Outfit, Poppins } from "next/font/google";
import Header from "@/components/header/Header";
import "../globals.css";

const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"] });
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const title = "Malik Abid Ali Awan | Graphic, Web & Game UI Designer";
const description =
  "Portfolio of Malik Abid Ali Awan, a graphic designer, web designer and Unity developer based in Rawalpindi, Pakistan.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${outfit.variable} ${poppins.variable}`}
    >
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
