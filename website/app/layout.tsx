import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://noor-technologies.vercel.app"),
  title: { default: "NOOR Technologies — Digital, made meaningful.", template: "%s — NOOR Technologies" },
  description: "We design, build and deploy thoughtful digital experiences, business websites and web applications.",
  applicationName: "NOOR Technologies",
  openGraph: { title: "NOOR Technologies", description: "Design. Build. Deploy.", type: "website", siteName: "NOOR Technologies" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#090b10" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
