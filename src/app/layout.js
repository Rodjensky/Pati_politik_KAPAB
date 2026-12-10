import "./globals.css";
import { siteMetadata } from "../data/content";
import SiteLayout from "../components/SiteLayout";

export const metadata = {
  metadataBase: new URL("https://viktwa.org"),
  title: `${siteMetadata.name} – ${siteMetadata.tagline}`,
  description: siteMetadata.description,
  keywords: [
    "VIKTWA",
    "Groupement Politique",
    "Haïti",
    "Ansanm pou chanje Ayiti",
    "Politique Haïtienne",
    "Démocratie",
    "Souveraineté",
    "Patriotisme",
  ],
  authors: [{ name: "VIKTWA Groupement Politique" }],
  icons: {
    icon: "/images/kapab-logo.png",
    apple: "/images/kapab-logo.png",
  },
  openGraph: {
    title: `${siteMetadata.name} – Site Officiel`,
    description: siteMetadata.description,
    url: "https://viktwa.org",
    siteName: siteMetadata.fullName,
    images: [
      {
        url: "/images/kapab-logo.png",
        width: 800,
        height: 800,
        alt: "Logo KAPAB",
      },
    ],
    locale: "fr_HT",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#1D7A4C",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className="scroll-smooth font-sans">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                --font-sans: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                --font-serif: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              }
              body, * {
                font-family: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
              }
            `,
          }}
        />
      </head>
      <body className="font-sans bg-white text-viktwa-dark antialiased selection:bg-viktwa-navy selection:text-white min-h-screen">
        <SiteLayout>{children}</SiteLayout>
      </body>
    </html>
  );
}
