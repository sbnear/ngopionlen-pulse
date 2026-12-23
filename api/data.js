const SHEET_ID = "1rHCiLmKoSoOj1YBmWTeebI3hEp4J6YE72zJoP7dAf0M";

function parseCsv(text) {
  const rows = [];
  let row = [], cur = "", inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') { inQuotes = false; }
      else { cur += ch; }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(cur.trim()); cur = ""; }
      else if (ch === '\r') { /* skip */ }
      else if (ch === '\n') { row.push(cur.trim()); rows.push(row); row = []; cur = ""; }
      else { cur += ch; }
    }
  }
  if (cur.length || row.length) { row.push(cur.trim()); rows.push(row); }
  return rows;
}

function toNum(v) {
  if (v === undefined || v === null || v === "") return 0;
  const cleaned = String(v).replace(/[%s,+]/g, "").trim();
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

const FALLBACK_CONTENT = [
  { kode: "FB-001", tanggal: "2026-07-31", jam: "", platform: "Facebook", judul: "Cara Nambal Ban Paling Efektif", kategori: "Otomotif & Bengkel", style: "Raw Process + Subtitle", durasi: 31, hook: "Close-up pisau potong karet ban tubeless", tayangan: 61000, hookRate: 0, avgWatch: 20, retensi: 0, likes: 371, komen: 21, share: 1, save: 37, pengikut: 0, klik: 400, status: "VIRAL / WINNER", link: "", catatan: "Bukti awal audiens FB suka aksi bengkel + 400 klik Shopee" },
  { kode: "FB-002", tanggal: "2026-12-19", jam: "18:30", platform: "Facebook", judul: "Crane Mini Katrol Saku 6 Jalur", kategori: "Gear Outdoor", style: "Template #2 Raw Frame", durasi: 73, hook: "Orang tarik karung berat di pohon pakai 1 tangan", tayangan: 24, hookRate: 58.3, avgWatch: 10, retensi: 0.1, likes: 0, komen: 0, share: 0, save: 0, pengikut: 0, klik: 0, status: "EVALUASI", link: "", catatan: "Hook 58.3% kurang nendang & topik outdoor kurang dekat keseharian" },
  { kode: "FB-003", tanggal: "2026-12-20", jam: "09:10", platform: "Facebook", judul: "Belzona Cold Weld (Las Dingin Baja)", kategori: "Perkakas & Perbaikan", style: "Template #2 Raw Frame (CC FB)", durasi: 73, hook: "Pelat baja disambung sekuat las tanpa api & tanpa baut", tayangan: 66072, hookRate: 73.8, avgWatch: 34, retensi: 19.1, likes: 308, komen: 5, share: 9, save: 136, pengikut: 53, klik: 252, status: "VIRAL / WINNER", link: "", catatan: "WINNER! Hook 73.8% + 136 Save + 252 Klik Shopee + 53 followers (meledak jam ke-7)" },
  { kode: "FB-004", tanggal: "2026-12-21", jam: "", platform: "Facebook", judul: "Plastic Welder Hot Stapler (Jahit Plastik)", kategori: "Perkakas & Perbaikan", style: "Template #2 Raw Frame (cut 0:03)", durasi: 75, hook: "Kursi plastik pecah (0-3s) lalu dijahit kawat panas tanpa lem", tayangan: 0, hookRate: 0, avgWatch: 0, retensi: 0, likes: 0, komen: 0, share: 0, save: 0, pengikut: 0, klik: 0, status: "TERJADWAL", link: "", catatan: "Tes pola masalah nyata di 0-3s + cut pertama tepat di 0:03" },
  { kode: "IG-001", tanggal: "2026-12-19", jam: "11:26", platform: "Instagram", judul: "EP09 - Valve & Steam Dikepung Pengadilan", kategori: "Berita Tech & Game", style: "Template #1 Paper-Collage V2", durasi: 69, hook: "Valve & Steam dikepung pengadilan gugatan Rp13 Triliun", tayangan: 1031, hookRate: 0, avgWatch: 35, retensi: 0, likes: 26, komen: 0, share: 0, save: 3, pengikut: 0, klik: 0, status: "POTENSIAL", link: "", catatan: "Retensi kuat 35s (~51%) & 99.8% non-followers (94.4% Pria 18-34)" },
  { kode: "IG-002", tanggal: "2026-12-20", jam: "", platform: "Instagram", judul: "EP10 - CEO Roblox Digugat Insider Trading", kategori: "Berita Tech & Game", style: "Template #1 Paper-Collage V2", durasi: 60, hook: "Setelah Steam digugat sekarang giliran Roblox kena masalah besar", tayangan: 0, hookRate: 0, avgWatch: 0, retensi: 0, likes: 0, komen: 0, share: 0, save: 0, pengikut: 0, klik: 0, status: "TERJADWAL", link: "", catatan: "Isi angka 24-48 jam setelah tayang" },
  { kode: "IG-003", tanggal: "2026-12-21", jam: "", platform: "Instagram", judul: "EP11 - Bos Epic Games Klaim AI Bikin GTA 6", kategori: "Berita Tech & Game", style: "Template #1 Paper-Collage V2", durasi: 65, hook: "Game sekelas GTA 6 diklaim bakal bisa dibuat dalam hitungan bulan", tayangan: 0, hookRate: 0, avgWatch: 0, retensi: 0, likes: 0, komen: 0, share: 0, save: 0, pengikut: 0, klik: 0, status: "TERJADWAL", link: "", catatan: "Poster resmi GTA VI & logo Epic Games + pemicu Debat A vs B" },
  { kode: "TT-001", tanggal: "2026-12-15", jam: "", platform: "TikTok", judul: "Napoleon Kalah Perang Lawan 3000 Kelinci", kategori: "Fakta Unik", style: "Template #1 Paper-Collage V1", durasi: 65, hook: "Kaisar paling ditakuti Eropa kalah lawan kelinci", tayangan: 488, hookRate: 0, avgWatch: 7.35, retensi: 2.2, likes: 26, komen: 0, share: 0, save: 1, pengikut: 0, klik: 0, status: "EVALUASI", link: "", catatan: "Baseline TikTok lama: durasi terlalu panjang (completion rate 2.2%)" },
  { kode: "TT-002", tanggal: "2026-12-20", jam: "", platform: "TikTok", judul: "Kenapa Keyboard Susunannya QWERTY?", kategori: "Fakta Unik", style: "Format Cepat Interaktif (35s)", durasi: 35, hook: "Kamu pasti ngira QWERTY dibuat biar cepat - padahal memperlambat!", tayangan: 0, hookRate: 0, avgWatch: 0, retensi: 0, likes: 0, komen: 0, share: 0, save: 0, pengikut: 0, klik: 0, status: "TERJADWAL", link: "", catatan: "Eksperimen format cepat 35s - target completion rate 15-20%+" }
];

const FALLBACK_TREND = [
  { tanggal: "2026-12-01", tayangan: 2, pemirsa: 2, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-02", tayangan: 1, pemirsa: 1, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-03", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-04", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-05", tayangan: 1, pemirsa: 1, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-06", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-07", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-08", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-09", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-10", tayangan: 0, pemirsa: 0, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-11", tayangan: 146, pemirsa: 126, interaksi: 0, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-12", tayangan: 786, pemirsa: 710, interaksi: 3, kunjungan: 6, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-13", tayangan: 59, pemirsa: 47, interaksi: 1, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-14", tayangan: 427, pemirsa: 263, interaksi: 23, kunjungan: 8, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-15", tayangan: 346, pemirsa: 276, interaksi: 3, kunjungan: 13, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-16", tayangan: 400, pemirsa: 294, interaksi: 9, kunjungan: 4, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-17", tayangan: 344, pemirsa: 272, interaksi: 2, kunjungan: 3, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-18", tayangan: 406, pemirsa: 338, interaksi: 1, kunjungan: 0, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-19", tayangan: 1930, pemirsa: 1760, interaksi: 11, kunjungan: 9, klik: 0, pengikut: 0 },
  { tanggal: "2026-12-20", tayangan: 64968, pemirsa: 57395, interaksi: 340, kunjungan: 202, klik: 17, pengikut: 54 }
];

const FALLBACK_AFFILIATE = [
  { tanggal: "2026-12-20", kode: "FB-003", produk: "OLI MOTOR AHM MPX2 [0.65L / 0.8L]", kategori: "Otomotif & Bengkel", qty: 1, penjualan: 46000, komisi: 690, tipe: "Indirect", status: "Diproses" },
  { tanggal: "2026-12-21", kode: "FB-003", produk: "MAX PRO Headset Bluetooth Wireless 5.3", kategori: "Elektronik & Gadget", qty: 1, penjualan: 61800, komisi: 309, tipe: "Indirect", status: "Diproses" }
];

async function fetchSheetCsv(sheetName) {
  const url = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`;
  const res = await fetch(url, { redirect: "follow" });
  const text = await res.text();
  if (!res.ok || text.trim().startsWith("<!DOCTYPE") || text.includes("accounts.google.com")) {
    return null;
  }
  return parseCsv(text);
}

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  try {
    const [dbRows, trRows, affRows] = await Promise.all([
      fetchSheetCsv("Database Konten"),
      fetchSheetCsv("Tren Harian FB"),
      fetchSheetCsv("Shopee Affiliate")
    ]);

    if (dbRows && dbRows.length > 4) {
      const content = [];
      for (const r of dbRows) {
        if (!r[0] || !/^(FB|IG|TT|YT)-/i.test(r[0])) continue;
        content.push({
          kode: r[0] || "",
          tanggal: r[1] || "",
          jam: r[2] || "",
          platform: r[3] || "",
          judul: r[4] || "",
          kategori: r[5] || "",
          style: r[6] || "",
          durasi: toNum(r[7]),
          hook: r[8] || "",
          tayangan: toNum(r[9]),
          hookRate: toNum(r[10]),
          avgWatch: toNum(r[11]),
          retensi: toNum(r[12]),
          likes: toNum(r[13]),
          komen: toNum(r[14]),
          share: toNum(r[15]),
          save: toNum(r[16]),
          pengikut: toNum(r[17]),
          klik: toNum(r[18]),
          status: r[21] || (toNum(r[9]) === 0 ? "TERJADWAL" : "EVALUASI"),
          link: r[22] || "",
          catatan: r[23] || ""
        });
      }

      const trend = [];
      if (trRows) {
        for (const r of trRows) {
          if (!r[0] || !/^\d{4}-\d{2}-\d{2}/.test(r[0])) continue;
          trend.push({
            tanggal: r[0].slice(0, 10),
            tayangan: toNum(r[1]),
            pemirsa: toNum(r[2]),
            interaksi: toNum(r[3]),
            kunjungan: toNum(r[4]),
            klik: toNum(r[5]),
            pengikut: toNum(r[6])
          });
        }
      }

      const affiliate = [];
      if (affRows) {
        for (const r of affRows) {
          if (!r[0] || !/^\d{4}-\d{2}-\d{2}/.test(r[0])) continue;
          affiliate.push({
            tanggal: r[0].slice(0, 10),
            kode: r[1] || "",
            produk: r[2] || "",
            kategori: r[3] || "",
            qty: toNum(r[4]) || 1,
            penjualan: toNum(r[5]),
            komisi: toNum(r[6]),
            tipe: r[7] || "Indirect",
            status: r[8] || "Diproses"
          });
        }
      }

      if (content.length > 0) {
        return res.status(200).json({
          mode: "live",
          updatedAt: new Date().toISOString(),
          sheetUrl: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`,
          content,
          trend: trend.length ? trend : FALLBACK_TREND,
          affiliate: affiliate.length ? affiliate : FALLBACK_AFFILIATE
        });
      }
    }
  } catch (e) {
    // Fall back cleanly to latest snapshot
  }

  return res.status(200).json({
    mode: "snapshot",
    updatedAt: new Date().toISOString(),
    sheetUrl: `https://docs.google.com/spreadsheets/d/${SHEET_ID}/edit`,
    content: FALLBACK_CONTENT,
    trend: FALLBACK_TREND,
    affiliate: FALLBACK_AFFILIATE
  });
};
