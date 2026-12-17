import type { Metadata } from "next";
import { Be_Vietnam_Pro, Lora, Sriracha } from "next/font/google";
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

const sriracha = Sriracha({
  variable: "--font-display",
  subsets: ["vietnamese", "latin"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ổ của Bờ — Truyện dịch Trung, Nhật, Hàn mới mỗi ngày",
  description:
    "Đọc truyện dịch Trung Quốc, Nhật Bản, Hàn Quốc với giao diện trẻ trung, rõ nét, hỗ trợ sáng tối và tùy chỉnh đọc linh hoạt.",
  icons: {
    icon: "/logo.jpg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${beVietnamPro.variable} ${lora.variable} ${sriracha.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('goctruyen_site_theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bg-paper)] text-[var(--text-main)] selection:bg-[var(--accent)]/20 transition-colors duration-150">
        {children}
      </body>
    </html>
  );
}
