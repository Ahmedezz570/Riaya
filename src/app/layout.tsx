import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/app/contexts/AuthContext";
import Header from '@/components/Header';
export const metadata: Metadata = {
  title: "Hospital HMS",
  description: "Healthcare Management System",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
            <Header />
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
