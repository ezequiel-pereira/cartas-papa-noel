import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Cartas a Papá Noel | Correo Navideño Argentino",
  description:
    "Escribile tu carta a Papá Noel desde cualquier ciudad de Argentina y recibí al instante tu postal ilustrada desde el Polo Norte.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0c1930] text-[#1c1917] selection:bg-amber-200 selection:text-red-900">
        {children}
      </body>
    </html>
  );
}
