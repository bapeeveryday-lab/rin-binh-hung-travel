// Tải ảnh thật từ Drive của Rin về public/photos (Drive tự đổi HEIC sang JPEG).
import { writeFile } from "node:fs/promises";
const photos = {
  hero: "1jCyn2xwpijSqvO0HkiNTp_XT4ET9BjjA",
  "binh-hung-2n1d": "1TH3ypikBcM2YaoCA3T5HjGb7RYBeq4qX",
  "binh-hung-3n2d": "1XWO1MgJJkwXEHP3OiECCH2pbYGpBdhpt",
  "binh-hung-binh-ba-3n2d": "19lKZDq4DX4k-lyM9uJZh10-kE6UBluOA",
  "binh-hung-vinh-hy-3n2d": "1izlzWQPmdt-7rvaVI8mN_MyP-PtG1MLF",
};
for (const [name, id] of Object.entries(photos)) {
  try {
    const res = await fetch(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`);
    if (!res.ok || !res.headers.get("content-type")?.startsWith("image/")) throw new Error("ảnh chưa được chia sẻ công khai");
    await writeFile(`public/photos/${name}.jpg`, Buffer.from(await res.arrayBuffer()));
    console.log("Đã tải", name);
  } catch (e) { console.error("Lỗi", name, e.message); process.exitCode = 1; }
}
