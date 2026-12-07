---
title: "[CMS] Blazor WASM Boilerplate"
category: Development
image: "/assets/work/cms-blazor-wasm-boilerplate/cover.png"
isHighlight: true
createdAt: "2025-03-04T10:30:00Z"
createdBy: "Richard Alvin"
---

CMS boilerplate ini dibuat menggunakan Blazor WebAssembly (Blazor WASM). Blazor WASM adalah framework frontend berbasis .NET yang memungkinkan developer membangun web CMS interaktif menggunakan C#. Aplikasi Blazor WASM berjalan langsung di browser menggunakan WebAssembly.

Keuntungan menggunakan Blazor WASM untuk proyek CMS:

- Dikarenakan berbasis C#, kita dapat dengan mudah membuat backend services digabung pada Blazor WASM atau .NET Core terpisah
- Blazor bersifat component base. Sehingga komponen yang dibuat dapat digunakan kembali pada page lain.
- Performa setelah dibuka pertama kali sangat baik
- Kemudahan Go Public karena bisa dideploy di Vercel, Netlify, dan layanan cloud lainnya

Kekurangan menggunakan Blazor WASM untuk proyek CMS:

- Pertama kali dibuka memerlukan waktu dikarenakan menggunakan WASM yang berjalan langsung di browser. Sehingga perlu mendownload data yang diperlukan
- Dokumentasi yang terbilang masih sedikit dibandingkan framework frontend yang lain

Dashboard CMS berisi header dan juga card yang dapat digunakan untuk menyampaikan informasi. Selain itu tabel yang digunakan menggunakan package QuickGrid yang dapat dilihat pada gambar di bawah ini.

![](/assets/work/cms-blazor-wasm-boilerplate.png)

Selain itu juga terdapat sidebar menu, yang berisi beberapa komponen seperti user management, role management, category management, upload file. Untuk login page masih dalam tahap pengembangan yang akan diupdate segera.
