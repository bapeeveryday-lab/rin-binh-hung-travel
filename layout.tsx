import "./globals.css";
import Link from "next/link";
import Script from "next/script";
import { SITE_URL } from "@/data/site";
import { Be_Vietnam_Pro } from "next/font/google";
import { HOTLINE } from "@/data/tours";
const font = Be_Vietnam_Pro({ subsets: ["vietnamese", "latin"], weight: ["400", "600", "800"] });
export const metadata = { metadataBase: new URL(SITE_URL), openGraph: { type: "website", locale: "vi_VN", siteName: "Rin Bình Hưng Travel", images: ["/photos/hero.jpg"] }, title: { default: "Tour Bình Hưng | Rin Bình Hưng Travel", template: "%s | Rin Bình Hưng Travel" }, description: "Tour du lịch Bình Hưng, Bình Ba, Vĩnh Hy. Gửi yêu cầu đặt tour trực tuyến." };
const ga = process.env.NEXT_PUBLIC_GA_ID, pixel = process.env.NEXT_PUBLIC_PIXEL_ID;
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi"><body className={font.className}>
      <header><Link href="/">RIN Bình Hưng Travel</Link></header>
      <main>{children}</main>
      <footer>Hotline: <a href={`tel:${HOTLINE}`}>{HOTLINE}</a> (Toàn)</footer>
      <nav className="bar">
        <a href={`tel:${HOTLINE}`}>Gọi ngay</a>
        <a href={`https://zalo.me/${HOTLINE}`}>Zalo</a>
        <Link className="cta" href="/dat-tour">Đặt tour</Link>
      </nav>
      {ga && <><Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} /><Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')`}</Script></>}
      {pixel && <Script id="pixel">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixel}');fbq('track','PageView')`}</Script>}
    </body></html>
  );
}
