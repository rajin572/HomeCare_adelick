import { Poppins, Arsenal, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider } from "antd";
import { mainTheme } from "@/theme";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const arsenal = Arsenal({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--arsenal",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--hanken",
});

export const metadata = {
  title: "Adelik Healthcare Ltd",
  template: "%s - Adelik",
  description: "Compassionate Care, Right Where You Feel Most Comfortable",
  keywords: [
    "Adelik",
    "Compassionate care",
    "Home care",
    "Live in care",
    "Complex care",
    "Domiciliary care",
  ],
  openGraph: {
    title: "Adelik Healthcare Ltd",
    description: "Compassionate Care, Right Where You Feel Most Comfortable",
    images: [
      {
        url: "./opengraph-image.png",
        width: 1920,
        height: 1080,
      },
    ],
    url: "https://adelikhealthcare.co.uk/",
    type: "website",
    siteName: "Adelik Healthcare Ltd",
  },

  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  twitter: {
    card: "summary_large_image",
    title: "Adelik Healthcare Ltd",
    description: "Compassionate Care, Right Where You Feel Most Comfortable",
    images: ["./opengraph-image.png"],
    creator: "@adelik-healthcare-ltd",
  },

  robots: {
    index: true,
    follow: true,
    "max-video-preview": -1,
    "max-image-preview": "large",
    "max-snippet": -1,
  },

  metadataBase: new URL("https://adelikhealthcare.co.uk/"),
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={poppins.className + arsenal.className + hanken.className}
      >
        {/* <NextTopLoader
          color="#D3EBE7"
          initialPosition={0.08}
          crawlSpeed={200}
          height={3}
          crawl={true}
          showSpinner={true}
          easing="ease-in-out"
          speed={200}
          shadow="0 0 10px #D3EBE7,0 0 5px #D3EBE7"
          template='<div class="bar" role="bar"><div class="peg"></div></div> 
  <div class="spinner" role="spinner"><div class="spinner-icon"></div></div>'
          zIndex={1600}
          showAtBottom={false}
        /> */}
        <Toaster position="top-center" richColors />
        <AntdRegistry>
          <ConfigProvider theme={mainTheme}>{children}</ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}
