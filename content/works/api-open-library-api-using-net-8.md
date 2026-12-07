---
title: "[API] Open Library API using .NET 8"
category: Development
image: "/assets/work/api-open-library-api-using-net-8/cover.png"
isHighlight: true
createdAt: "2025-05-05T00:00:00Z"
createdBy: "Richard Alvin"
---

Github Link: [https://github.com/RichardAlvin/OpenLibraryAPI](https://github.com/RichardAlvin/OpenLibraryAPI)

## Apa itu Open Library API?

Open library API adalah proyek mandiri yang bertujuan untuk menyimpan buku, file, ppt, dan lainnya agar dapat diakses secara publik maupun berbayar oleh masyarakat. Selain itu, proyek ini dibuat untuk mengimplementasikan pembuatan API menggunakan .NET 8.

## Package Proyek

- Microsoft.AspNetCore.Identity.EntityFrameworkCore (8.0.5)
- Microsoft.EntityFrameworkCore.Design (8.0.5)
- Microsoft.EntityFrameworkCore.SqlServer (8.0.5)
- Microsoft.EntityFrameworkCore.Tools (8.0.5)
- AutoMapper (13.0.1)
- Swashbuckle.AspNetCore (6.4.0)

## Struktur Proyek

Berikut merupakan struktur proyek yang saya gunakan

![](/assets/work/api-open-library-api-using-net-8/struktur.png)

Dari struktur diatas, dalam satu solution OpenLibraryAPI, saya memisahkan menjadi 8 proyek (2 web project dan 6 class project). Kedua web project tersebut dipisah dengan tujuan agar memisahkan antara API untuk CMS Admin dan Website publik. Pada class project **Configuration** berisi konfigurasi seperti automapper, role claims, roles info dan lain sebagainya. Pada class project **DataAccess** berisi model, dbcontext dan juga file migrasi. Untuk **Exceptions, Requests, Responses,** dan **Services** dipisahkan dari 2 web project agar lebih modular, reusability, dan menerapkan clean architecture.

## Hasil Implementasi

Berikut merupakan project ketika berhasil dijalankan, melakukan login by username, mengakses API yang terautentikasi:

![](/assets/work/api-open-library-api-using-net-8/cover.png)

![](/assets/work/api-open-library-api-using-net-8/login.png)

![](/assets/work/api-open-library-api-using-net-8/test-api-1.png)

![](/assets/work/api-open-library-api-using-net-8/test-api-2.png)
