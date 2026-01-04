// app/layout.tsx
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import LayoutClient from "./layoutClient"; // Import your client-side layout

export const metadata = {
  title: "Lavora",
  description: "Next.js 13 Shopping App",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>

        {/* Wrap all pages inside LayoutClient */}
        <LayoutClient>{children}</LayoutClient>
      </body>
    </html>
  );
}
