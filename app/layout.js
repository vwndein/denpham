import { GeistMono } from "geist/font/mono";
import { Analytics } from "@vercel/analytics/next";
import "devicon/devicon.min.css";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://denpham.com"),
  title: {
    default: "Van Den Pham (Luke)",
    template: "%s | Van Den Pham",
  },
  description:
    "Van Den Pham (Luke), Computer Science student at Arizona State University building full-stack products: TransitPulse, Sundial and QuizCraft.",
  openGraph: {
    title: "Van Den Pham (Luke)",
    description: "Software Engineer · CS @ ASU",
    url: "https://denpham.com",
    siteName: "Van Den Pham",
    images: ["/images/photo.jpg"],
    type: "website",
  },
};

const themeScript = `try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'}document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={GeistMono.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="wrap">
          <Header />
          {children}
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  );
}
