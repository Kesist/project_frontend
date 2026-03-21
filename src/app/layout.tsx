import type { Metadata } from "next";
import "./globals.css";
import TopMenu from "../components/TopMenu";
import NextAuthProvider from "../providers/NextAuthProvider";
import ReduxProvider from "../redux/ReduxProvider";
import { getServerSession } from "next-auth";
import { authOptions } from "./api/auth/[...nextauth]/authOptions";

export const metadata: Metadata = {
  title: "Venue Explorer",
  description: "Venue booking website",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased bg-white">
        <NextAuthProvider session={session}>
          <ReduxProvider>
            <TopMenu />
            {children}
          </ReduxProvider>
        </NextAuthProvider>
      </body>
    </html>
  );
}