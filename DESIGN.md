# DESIGN.md - Hafizh Sulthan Bachtiyar Portfolio

Identitas: portfolio dark-mode untuk **Hafizh Sulthan Bachtiyar**, Software Engineer dan IT Support / Field Operations dari Jawa Timur, Indonesia. Fokus pada proyek nyata (web, mobile, e-Procurement, AI tooling, dan operasional lapangan).

## Dials

Dial: ENERGY 3 / RHYTHM 2 / MOTION 2.

- **ENERGY 3**: Hero stage molten-amber (`#F56504` -> `#F1010E`) dengan portrait cutout sebagai focal point utama di atas kanvas obsidian gelap (`#07070A`).
- **RHYTHM 2**: Grid proyek seragam 2 kolom (`SelectedWorksSection`), diselingi editorial 2-kolom (`AboutSection`), marquee teknologi + daftar pengalaman expandable (`ProcessAndProofSection`), dan closing card (`FooterSection`).
- **MOTION 2**: Scroll-linked parallax hero, scroll-reactive specular glint (`ScrollGlassGlint`), marquee teknologi, magnetic CTA (`MagneticButton`), dan transition reveal yang menghormati `prefers-reduced-motion` (`MotionConfig reducedMotion="user"`).

## Palette & Single-Theme Rationale (`R-21`)

- Single dark theme enforced (`<html class="dark">`, `#07070A`): seluruh komposisi visual dibangun menyatu dengan latar gelap studio portrait dan aksen `#FF551A` + efek refraksi kaca (`liquid-glass-*`), sehingga memaksa light toggle justru merusak keterbacaan portrait cutout dan kontras kartu kaca.
- Core: `#07070A` (obsidian), `#111115` (surface), `#17171D` (elevated).
- Single accent: `#FF551A` (vermilion) untuk penanda section, indeks numerik, dan CTA utama.
- Teks & kontras AA (`>= 4.5:1`):
  - Teks utama `#FFFFFF` / `#F4F4F5` dan sekunder `#D4D4D8` / `#A1A1AA` (`zinc-400`, 7.16-7.85:1 di permukaan gelap; hindari `zinc-500` untuk teks normal).
  - Di atas aksen `#FF551A`, gunakan tinta gelap `#09090B` (6.22:1) agar memenuhi WCAG AA teks normal.
  - Di hero stage, gradien molten-amber dibiarkan terang (`from-black/18 via-transparent to-[#140504]/90`) sesuai pilihan pemilik brand agar karakter warna studio tetap utuh.

## Radius Hierarchy (`R-11`)

- `24px` (`rounded-3xl`): Kartu proyek, accordion pengalaman, closing card, serta modal/drawer shell.
- `16px` (`rounded-2xl`): Frame preview media, panel catatan, dan kartu command palette.
- `12px` (`rounded-xl`): Track kontrol tab/filter, tombol aksi sekunder (`View CV`, `Save PDF`, `Download .txt`, `Live demo`, `Source code`, `Copy email`, `More on GitHub`), role index links, serta toast.
- `8px` (`rounded-lg`): Lensa aktif di dalam tablist, tombol tab individu, label tag stack, dan tombol `"Expand"`.
- `9999px` (`rounded-full`): Khusus kapsul `Navbar` mengambang, kapsul CTA primer (`Get in touch`, WhatsApp handoff), tombol ikon bulat (`44x44px`), dan indikator bullet/dot.

## Rationale Behind Visual Choices

- Font pairing (`Plus Jakarta Sans` + `Geist` + `Geist Mono`): memisahkan judul editorial tegas, teks UI bersih, dan angka/shortcut teknis yang mudah dipindai (`tabular-nums`).
- Organizations strip `"Teams & Programs I've Worked With"` di bawah hero dipertahankan sesuai pilihan pemilik brand sebagai ringkasan cepat tim/program yang pernah diikuti.
- Typography:
  - Display headings (`h1`-`h4`): `Plus Jakarta Sans` untuk karakter tegas dan modern.
  - Body & UI controls: `Geist` untuk keterbacaan antarmuka teknis.
  - Technical metadata (tahun, indeks, shortcut keyboard): `Geist Mono` (`tabular-nums`).

## Assets & Honesty

- Seluruh screenshot proyek menggunakan tangkapan layar asli produk (`public/assets/hafizh/*` dan `public/assets/aistudio/` yang aktif dipakai), bukan gambar placeholder template.
- Tidak ada em dash (`—`) di teks antarmuka, metadata, atau ekspor CV.

## Accessibility & Mobile

- Skip link ke `#main-content` sebagai elemen fokus keyboard pertama.
- Target sentuh minimum `44x44px` (`h-11` / `min-h-11`) untuk semua tombol, tautan, tab, dan kontrol modal/drawer.
- Semua modal, drawer, dan command palette mendukung `Escape`, `:focus-visible`, focus trap (`Tab` / `Shift+Tab`), `inert` pada latar belakang, serta pengembalian fokus ke elemen pembuka.
- State kosong (`empty state`) tersedia saat filter proyek tidak memiliki hasil.
