# Playbook Website — aplikasi alur kerja

Versi Next.js dari desain "Playbook Website — desain panduan visual". Satu halaman untuk memandu proyek website melewati 14 fase.

## Fitur

- **Gerbang per fase.** Fase berikutnya terbuka setelah semua syarat lanjut dicentang dan fase ditandai lolos. Kalau satu centang dicabut, fase itu dibuka ulang dan fase sesudahnya terkunci lagi.
- **Penanggung jawab dan tenggat** per fase, dengan tanda "Lewat N hari".
- **Tiga tampilan:** Bagan, Pipeline (kanban per tahap), dan Daftar (cari, saring status atau PJ, urutkan).
- **Panel kartu:** checklist, hasil wajib, dan prompt yang bisa disalin. Di desktop muncul sebagai laci, di HP sebagai lembar bawah.
- Checklist go-live, template prompt A–G, prinsip, dan pelajaran.

Progres disimpan di `localStorage` browser (kunci `playbook-progress-v1`). Data tidak dikirim ke server dan tidak dibagi antarperangkat.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run check    # lint + unit test + build
```

## Struktur

- `src/lib/playbook.ts` berisi semua isi playbook. Ubah file ini kalau playbook berubah.
- `src/lib/progress.ts` berisi logika gerbang dan tenggat (fungsi murni, dites di `progress.test.ts`).
- `src/lib/store.ts` berisi penyimpanan `localStorage` dan hook `useProgress`.
- `src/components/` berisi UI.
# playbook
