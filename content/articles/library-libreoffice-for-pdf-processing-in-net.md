---
title: "Library & LibreOffice for PDF Processing in .NET"
category: Development
image: "/assets/article/library-libreoffice-for-pdf-processing-net/cover.png"
isHighlight: true
createdAt: "2025-02-27T10:30:00Z"
---

## Mengapa PDF itu penting?

Kompatibilitas PDF yang tinggi di berbagai platform, konsistensi konten, mudah dibagikan, diprint, serta ukuran file yang biasanya lebih kecil dibandingkan format lain seperti .ppt, .doc, maupun .xlsx menyebabkan banyak user yang membutuhkan format file PDF. Selain itu terdapat fitur keamanan di PDF seperti password protection dan digital signature.

## Pentingnya Pemilihan Library PDF!!

Pemilihan library PDF sangatlah penting untuk program yang kita buat. Rata-rata library PDF yang sesuai dengan kebutuhan kita sudah Open Source atau gratis. Cari library PDF yang mudah diimplementasi dengan dokumentasi yang jelas dan lengkap. Dengan adanya library PDF yang tepat, kita dapat mengefisiensi pengembangan sistem yang kita buat

## PDF Content Extraction

Tujuan: Mendapatkan teks dan lokasi teks dari suatu PDFTipe PDF:

- **Searchable PDF** Teks disimpan secara digital dalam format yang bisa dibaca ulang. Struktur teks bisa diakses termasuk posisi kata dan halaman.
- **Scanned PDF** Konten berupa gambar hasil scan. Sehingga diperlukan teknik OCR untuk mengestrak teks seperti Tesseract OCR, AWS Textract, Google Vision API, Azure AI Vision, dll

## PDF Watermark

Tujuan: Menandai dokumen agar tidak disalahgunakan dan biasanya dipakai pada Dokumen Resmi, Keuangan, Akademik, Hukum, Konten Digital, dll.Teknik Watermark: Overlay Watermark dan Underlay Watermark

## PDF Conversion

Tujuan: Mengkonversi suatu document atau halaman web ke dalam format PDF.Teknik: Menggunakan LibreOffice atau bisa menggunakan rendering engine seperti chromium

## Perbandingan Library PDF

![](/assets/article/library-libreoffice-for-pdf-processing-net/perbandingan-library-pdf.png)

## Libre Office

bersifat open source dikembangkan oleh The Document Foundation. Libre Office dapat menjadi alternatif untuk microsoft office serta ada di berbagai platform OS seperti windows, linux, dan macOS. Kompatible dengan banyak format file serta bisa konversi file secara otomatis melalui command line. Jika ingin explore lebih jauh dapat mengunjungi link berikut: [LibreOffice-Doc](https://www.libreoffice.org/download/download-libreoffice/)
