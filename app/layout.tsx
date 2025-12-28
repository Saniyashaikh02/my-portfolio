import "./globals.css";
import Navbar from "./components/Navbar";
import CanvasParticles from "./components/CanvasParticles";


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* BACKGROUND STARS */}
        <CanvasParticles />

        {/* NAVBAR */}
        <Navbar />

        {/* PAGE CONTENT */}
        <main className="relative z-10">
          {children}
        </main>
      </body>
    </html>
  );
}
