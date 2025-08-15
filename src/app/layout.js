import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "CookTube - Cooking Recipes",
  description: "Discover amazing cooking recipes and tutorials",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
