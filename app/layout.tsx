import type { Metadata } from "next";
import { profile } from "@/data/profile";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.headline}`,
  description: profile.summary,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const themeScript = `try{var t=localStorage.getItem("portfolio-theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="corner-dots" aria-hidden="true">
          <span className="corner-dots__grid corner-dots__grid--top-left" />
          <span className="corner-dots__grid corner-dots__grid--top-right" />
          <span className="corner-dots__grid corner-dots__grid--bottom-left" />
          <span className="corner-dots__grid corner-dots__grid--bottom-right" />
        </div>
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
