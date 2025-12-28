import "./globals.css";
import ReactQueryProvider from "./providers/react-query-provider";
import { Toaster } from "@/components/ui/toaster";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Support Tickets",
    template: "Support Tickets",
  },
  description:
    "A support ticket management application built with Next.js, TanStack Query, React Hook Form, Zod, and Tailwind CSS.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ReactQueryProvider>
          {children}
          <Toaster />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
