import type { Metadata } from "next";

import "./globals.css";


export const metadata: Metadata = {

  title: "NESIA Consulting | Votre avenir commence ici",

  description:
    "NESIA Consulting vous accompagne dans vos projets d'études, de formation linguistique et de mobilité internationale depuis Douala, Cameroun.",

  keywords: [
    "NESIA Consulting",
    "Immigration Canada",
    "TCF Canada",
    "Études à l'étranger",
    "Bourses Chine",
    "Formation linguistique",
    "Douala Cameroun",
  ],

};


export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {

  return (

    <html lang="fr">

      <body>

        {children}

      </body>

    </html>

  );

}