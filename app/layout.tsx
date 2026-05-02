import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Discord Code Snippet Vault – Archive & Search Code from Discord",
  description: "Automatically extract and index code snippets shared in Discord servers with searchable AI-generated tags."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="49870fe5-1eb1-4c4d-8cdd-bf8c1dd4a2c9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
