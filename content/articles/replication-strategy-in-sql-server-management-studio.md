---
title: "Replication Strategy in SQL Server Management Studio"
category: Database
image: "/assets/article/replication-strategy-in-sql-server-management-studio/cover.png"
isHighlight: true
createdAt: "2025-04-18T10:30:00Z"
---

## What is SQL Server Replication?

Salah satu teknologi pada SQL Server yang mampu menduplikat dan mendistribusikan data dari satu database ke database lainnya serta menyinkronkan data antar database untuk menjaga konsistensi yaitu **Replication**. Ada tiga tipe replication yang tersedia pada SQL Server:

- Transactional Replication
- Merge Replication
- Snapshot Replication

## Common Use Cases

- Replikasi ke database lain, jadi satu database untuk menulis data dan database replikasi lainnya untuk membaca data. Mengurangi beban pada database tulis.
- Share data ke database lainnya yang membutuhkan pembaruan data.
- Data warehousing and reporting.

## Preparation Transactional Replication

Membuat dua database, DatabaseA (tempat insert, update, delete data) dan DatabaseB (tempat read data). DatabaseA akan menyinkronkan dan mereplikasikan datanya ke DatabaseB. Install SQL Server Replication dengan membuka file SQL Server 2022 Installation Center. Pilih New SQL Server Standalone Installation or add features to an existing installation.

![](/assets/article/replication-strategy-in-sql-server-management-studio/install-replication-1.png)

Pilih folder Developer_ENU dan klik Ok.

![](/assets/article/replication-strategy-in-sql-server-management-studio/install-replication-2.png)

Setelah itu akan masuk ke SQL Server 2022 Setup. Disini kita next aja sampai di submenu Installation Type, pilih "Add features to an existing instance of SQL Server 2022".

![](/assets/article/replication-strategy-in-sql-server-management-studio/install-replication-3.png)

Pada menu Feature Selection, centang "SQL Server Replication" dan klik next sampai installation complete.

![](/assets/article/replication-strategy-in-sql-server-management-studio/install-replication-4.png)

![](/assets/article/replication-strategy-in-sql-server-management-studio/install-replication-5.png)

## Build Local Publications

- Di SSMS, buka folder replication
- Create new local publications
- Pada publication database, pilih database yang akan direplikasi
- Pilih Transactional publication
- Pilih tabel yang ingin direplikasi
- Pada snapshot agent, pilih create a snapshot immediately
- Connect to publisher by impersonating the process account
- Finish create publication

![](/assets/article/replication-strategy-in-sql-server-management-studio/create-publication-1.png)

![](/assets/article/replication-strategy-in-sql-server-management-studio/create-publication-2.png)

## Build Local Subscriptions

- Di SSMS, buka folder replication
- Create new local subscriptions
- Pilih publication yang tadi kita buat
- Pilih run all agents at the distributor (push subscriptions)
- Pilih subscriber database yang menjadi subscriber
- Pada Distribution Agent Security, pilih By Impersonating the process account
- Finish create subscription

![](/assets/article/replication-strategy-in-sql-server-management-studio/create-subscription-1.png)

![](/assets/article/replication-strategy-in-sql-server-management-studio/create-subscription-2.png)

## Replication Configuration

Buka replication monitor pada publikasi, terlihat disana replikasi masih belum berjalan dan perlu dikonfigurasi terlebih dahulu. Pada publikasi yang telah dibuat, pilih tab menu agent. Klik start snapshot agent.

![](/assets/article/replication-strategy-in-sql-server-management-studio/replication-configuration-1.png)

Tips and trick jika start agent gagal:

- Jika tidak bisa start agent, maka coba cek services windows, dan restart SQL Server Agent (MSSQLSERVER)
- Jika muncul error dimana gagal mengakses folder repldata, maka bisa cek SQL Server Agent (MSSQLSERVER) -> properties -> log on -> ambil account yang dipakai untuk menjalankan services tersebut. Gunakan user tersebut untuk menambahkan user ke security folder repldata dan menambahkan akses write maupun full access

## Testing and Result

Ketika kita cek databaseB, maka akan terlihat data yang ada di databaseA tereplikasi ke databaseB.

![](/assets/article/replication-strategy-in-sql-server-management-studio/result-1.png)

## Referensi:

- Pengalaman pribadi selama bekerja
- [https://learn.microsoft.com/en-us/sql/relational-databases/replication/sql-server-replication?view=sql-server-ver16](https://learn.microsoft.com/en-us/sql/relational-databases/replication/sql-server-replication?view=sql-server-ver16)
- [https://learn.microsoft.com/en-us/sql/relational-databases/replication/administration/best-practices-for-replication-administration?view=sql-server-ver16](https://learn.microsoft.com/en-us/sql/relational-databases/replication/administration/best-practices-for-replication-administration?view=sql-server-ver16)
