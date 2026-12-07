# Cara menulis Works & Articles

Semua isi Works dan Articles sekarang berupa file **Markdown** (`.md`), satu file per tulisan:

```
content/
  works/      <- satu file .md per work
  articles/   <- satu file .md per article
  bookshelf/  <- satu file .md per buku
```

Nama file = slug di URL. Contoh: `content/works/web-visitory.md` tampil di `/works/web-visitory`.
Pakai huruf kecil, angka, dan tanda `-` saja untuk nama file.

## Menambah work / article baru

1. Copy `content/works/_template.md` (atau `content/articles/_template.md`), ganti namanya, misalnya `content/works/web-toko-online.md`.
2. Isi bagian atas file (frontmatter):

   ```
   ---
   title: "[Web] Toko Online"
   category: Development
   image: "/assets/work/web-toko-online/cover.png"
   isHighlight: false
   createdAt: "2026-12-06T00:00:00Z"
   ---
   ```

   - `category` harus sama dengan salah satu `name` di `data/work-category.json` / `data/article-category.json`.
   - `image` = cover di card dan di atas halaman detail. Taruh gambarnya di `public/assets/...`.
   - `isHighlight: true` supaya muncul di Home dan bagian "Related".
   - Daftar diurutkan dari `createdAt` terbaru.
   - Opsional: `createdBy` (default "Richard Alvin"), `updatedAt`.
3. Tulis isinya di bawah `---` kedua. Simpan, refresh halaman. Selesai, tidak perlu restart.

File yang namanya diawali `_` (misalnya `_template.md`, `_draft-ide.md`) tidak ditampilkan di website, jadi bisa dipakai untuk draft.

## Menambah buku di Bookshelf

1. Copy `content/bookshelf/_template.md`, ganti namanya, misalnya `content/bookshelf/atomic-habits.md`.
2. Isi bagian atas file:
   - `category`: salah satu `name` di `data/bookshelf-category.json` (History, Self Improvement, Economy, Religion, Other).
   - `rating`: angka 1 sampai 5, boleh desimal (`4.5`). Kosongkan kalau belum mau kasih rating.
   - `progressPercent`: `100` kalau sudah selesai. Kalau masih dibaca, isi persennya dan `currentChapter`.
   - `statusBadge`: label kecil di card, misalnya `Finished`, `Reading`, `MUST READ CANON`.
   - `tags`: daftar dalam kurung siku, misalnya `[Biografi, Sejarah]`.
   - `image`: cover buku, taruh di `public/assets/bookshelf/<slug>/cover.jpg`. Boleh kosong.
3. Tulis ringkasan di bawah `## Ringkasan` dan pendapat kamu di bawah `## Review`. Keduanya pakai Markdown biasa.

## Cheat sheet Markdown

| Mau apa | Tulis begini |
| --- | --- |
| Subjudul | `## Latar Belakang` (sub-subjudul: `### ...`) |
| Paragraf baru | Kosongkan satu baris |
| Baris baru dalam paragraf | Cukup tekan Enter |
| Tebal / miring | `**tebal**`, `*miring*` |
| Bullet point | `- poin` (sub-poin: dua spasi lalu `- `) |
| Nomor | `1. langkah pertama` |
| Link | `[teks](https://contoh.com)` |
| Gambar | `![](/assets/work/slug/gambar.png)` |
| Gambar + caption | `![Halaman Login](/assets/work/slug/login.png "Halaman Login")` |
| Kode | `` `inline` `` atau blok dengan tiga backtick |
| Kutipan | `> teks` |

## Embed YouTube / PDF

HTML biasa tetap boleh ditaruh di file Markdown, di baris tersendiri:

```html
<iframe src="https://www.youtube.com/embed/VIDEO_ID" allowfullscreen></iframe>
```

YouTube otomatis tampil 16:9. Untuk PDF satu layar penuh:

```html
<div style="height:100vh;overflow:hidden;"><iframe src="/assets/work/slug/file.pdf" style="width:100%;height:100%;border:none;"></iframe></div>
```

## Preview saat menulis

Di VS Code buka file `.md` lalu tekan `Ctrl+Shift+V` (atau `Ctrl+K V` untuk preview di samping).
