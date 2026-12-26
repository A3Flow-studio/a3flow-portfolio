# Hero Option 1 — Carved Plaster Relief (Archived)

**Status:** Diarsipkan pada `2026-12-26` (voting tim dimenangkan oleh **Option 3 — Pure Quiet Plaster Wall** di `src/components/HeroQuietWall.tsx`).

## Konsep Visual
Tiga alur *bas-relief* S-curve paralel yang mengikuti sketsa `sketch_02_arch_portal.png` dan menyatu secara material dengan dinding plester kapur *limewash* `ArchWindowPortal.tsx`:
- **Tanpa garis hitam & tanpa partikel:** kedalaman dibentuk murni dari gradasi isi alur, bayangan cekung atas (`feGaussianBlur stdDeviation="2.4"`), dan highlight punggung bawah (`stdDeviation="1.1"`).
- **Sapuan cahaya kursor 60fps:** `<radialGradient>` yang digeser langsung via DOM `ref` (tanpa re-render React) dan otomatis nonaktif pada `prefers-reduced-motion`.
- **Paralaks & hover editorial:** pergeseran paralaks lembut mengikuti `springX` / `springY`, lalu kontras alur meredup tipis saat jendela lengkung di-hover sembari memunculkan **`Ideas`** (kiri) dan **`Motion.`** (kanan).

## Isi Arsip
- `HeroPlasterRelief.tsx` — komponen React + Motion + SVG lengkap (siap pakai).
- `tokens.css` — token CSS khusus `--a3-relief-*` untuk mode **Warm Alabaster** (`:root`) dan **Obsidian** (`[data-theme="dark"]`).

## Cara Mengaktifkan / Menggunakan Kembali
1. Salin `HeroPlasterRelief.tsx` ke `src/components/HeroPlasterRelief.tsx`.
2. Gabungkan variabel `--a3-relief-*` dari `tokens.css` ke blok `:root` dan `[data-theme="dark"]` di `src/index.css`.
3. Di `src/components/HeroSection.tsx`, ganti `<HeroQuietWall />` dengan:
   ```tsx
   import { HeroPlasterRelief } from "./HeroPlasterRelief";

   <HeroPlasterRelief
     ready={ready}
     hovered={portalHovered}
     springX={springX}
     springY={springY}
   />
   ```
