import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "大學生學系轉生模擬器",
  description: "University Reincarnation Simulator",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-Hant"><body>{children}</body></html>;
}
