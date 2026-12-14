import Link from "next/link";
import { tours, fromPrice } from "@/data/tours";
export default function Home() {
  return (<>
    <section className="hero">
      <h1>Ra Bình Hưng, nghe biển gọi</h1>
      <p>Chọn chuyến đi của bạn, Rin liên hệ lại để xác nhận.</p>
      <a className="cta" href="#tours">Xem các tour</a>
    </section>
    <ul id="tours" className="tours">
      {tours.map((t) => (<li key={t.slug}>
        <div className="photo" role="img" aria-label={`Tour ${t.name}`} style={{ backgroundImage: `url(/photos/${t.slug}.jpg)` }} />
        <h2>{t.name}</h2><p>{t.duration}, {fromPrice(t)}</p>
        <Link href={`/tours/${t.slug}`}>Xem chi tiết</Link>
        <Link className="cta" href={`/dat-tour?tour=${t.slug}`}>Đặt tour</Link>
      </li>))}
    </ul>
  </>);
}
