import type { Metadata } from "next";
import { QueryProvider } from "@/components/QueryProvider";
import { TopBar } from "@/components/layout/TopBar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Room Booking",
  description: "See which office rooms are free and book one.",
};

// Applies the saved theme before the first paint. Dark is the default.
const themeScript = `(function(){try{var d=localStorage.getItem("theme")!=="light",r=document.documentElement;r.classList.toggle("dark",d);r.style.backgroundColor=d?"#020617":"#f8fafc";r.style.colorScheme=d?"dark":"light"}catch(e){}})()`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="dark h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col">
        <QueryProvider>
          <TopBar />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}
