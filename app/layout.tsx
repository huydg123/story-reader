import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora } from "next/font/google";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Góc Truyện — Đọc truyện chữ nhẹ nhàng, dễ nhìn",
  description:
    "Trang đọc truyện chữ đơn giản, giao diện sạch sẽ, cỡ chữ tùy chỉnh dễ đọc trên điện thoại và máy tính.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${beVietnamPro.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f4] text-[#1f1d1a] selection:bg-[#245949]/15 selection:text-[#1f1d1a]">
        {children}
      </body>
    </html>
  );
}
