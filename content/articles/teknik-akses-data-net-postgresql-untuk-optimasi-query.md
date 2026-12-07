---
title: "Teknik Akses Data pada .NET + PostgreSQL untuk Optimasi Query"
category: Development
image: "/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/cover.png"
isHighlight: false
createdAt: "2025-06-28T00:00:00Z"
---

## Kenapa Penting?

- Performa aplikasi baik = User Experience meningkat
- User dan data semakin bertambah
- Efisiensi Resources daripada harus mengeluarkan dana untuk menambah CPU, RAM, bandwidth dan lainnya
- Maintainability dan Reusability

## Raw SQL

Menulis SQL langsung tapi masih dalam kerangka ORM seperti EF Core
**Keuntungan:** Raw SQL dapat digunakan untuk memanggil view / function / sp, tidak perlu belajar ORM, kontrol penuh query.
**Kekurangan:** Rentan salah penulisan, bug, sql injection, sulit melakukan pemeliharaan.
**Penggunaan:** Query join multi table dengan logika khusus yang tidak bisa menggunakan ORM. Logika khusus seperti CTE, window function, dll.

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/raw-sql.png)

## Entity Framework Core

mengakses database melalui object model tanpa menulis SQL. EF Core mengelola query melalui LINQ dan dapat dikombinasikan dengan projection dan no tracking.
**Keuntungan:** EF Core mudah digunakan dan cepat dalam pengembangan. EF Core juga mudah dalam pemeliharaan kode program.
**Kekurangan:** Performa EF Core kurang optimal dibandingkan raw SQL. Selain itu juga perlu belajar EF Core dan LINQ ditambah konfigurasinya.
**Penggunaan:** Web app yang butuh cepat dalam pengembangan dan pemeliharaan dan aplikasi yang perlu cross database seperti SQL Server, PostgreSQL.

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/ef-core.png)

## Dapper

Dapper merupakan micro ORM ringan untuk .NET yang mengeksekusi raw SQL dan mapping otomatis.
**Keuntungan:** Cepat, ringan dan mudah dipadukan dengan raw SQL.
**Kekurangan:** kurang lengkap fitur ORM dan perlu menulis SQL secara eksplisit.
**Penggunaan:** butuh API yang response cepat, ringan, dan efisien.

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/dapper.png)

## View

Query SQL disimpan di database sebagai objek virtual yang terlihat seperti table tapi hasilnya dinamis.
**Keuntungan:** query dapat mudah dipakai ke proses lainnya (reusable) dan dapat menyembunyikan kompleksitas query dari aplikasi.
**Kekurangan:** tidak ada caching dan tidak bisa diindex.
**Penggunaan:** membuat laporan sederhana banyak join table.

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/view.png)

## Materialized View

Mirip seperti view, tapi hasil query disimpan secara fisik (cache) di database. Materialized view disimpan di disk dan bisa persistance jadi kalau restart bisa tetap ada.
**Keuntungan:** Performa jauh lebih cepat dan bisa di index
**Kekurangan:** Data tidak bisa up to date (harus direfresh manual/otomatis) dan butuh storage tambahan.
**Penggunaan:** dipakai untuk data yang besar tapi dak perlu real time, contoh buat report, dashboard yang datanya perlu direfresh satu hari sekali. Materialized view dapat dikombinasikan dengan trigger, jadi ketika ada input data, trigger tersebut akan merefresh data pada materialized view.

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/materialized-view.png)

## Function

Kumpulan perintah SQL yang disimpan dieksekusi di database server.
**Keuntungan:** Bisa kompleks logic dan bisa tambah parameter query untuk filter dan lainnya.
**Kekurangan:** Debug dan maintenance sulit serta lebih lambat dibandingkan view dan materialized view.
**Penggunaan:** aplikasi yang butuh batch update dan perhitungan kompleks di database.

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/function.png)

## Uji Performa

Untuk menguji performa teknik akses data diatas, saya menggunakan package Benchmark.Dotnet. Hasil uji performa dapat dilihat pada gambar di bawah:

![](/assets/article/teknik-akses-data-net-postgresql-untuk-optimasi-query/result.png)

Dari hasil diatas, dapat disimpulkan beberapa poin berikut:

- Pengggunaan Materialized View + Dapper merupakan kombinasi tercepat untuk akses data
- Penggunaan projection dan no tracking membantu mempercepat performa pemrosesan data
- Dapper memiliki alokasi memori yang lebih besar dibandingkan metode yang lain. Dikarenakan Dapper melakukan mapping manual menggunakan IL.Emit (proses lebih cepat tapi alokasi memori lebih banyak)
- Penggunaan Stored Procedure dan View, cocok untuk tim terpisah antara backend dan DBA
- Tingginya Standar Deviasi dan Error pada Raw SQL dan EF Core dikarenakan adanya entity tracking yang menambah overhead dan fluktuasi performa
- Dapper memiliki garbage collection yang lebih tinggi dari metode lainnya karena menciptakan banyak obyek kecil (Gen 0) dan obyek bertahan (Gen 1)
- EF Core dengan tracking di Gen 1 bernilai '-' karena alokasi obyek hanya hidup di Gen 0 saja dan langsung dibersihkan ketika sudah selesai
- EF Core lambat karena banyak overhead (tracking, parsing Linq, Materialisasi) tetapi memori yang dialokasikan lebih sedikit
