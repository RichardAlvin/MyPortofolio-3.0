---
title: "Logging (Developer Best Friend) Implementation in .NET"
category: Development
image: "/assets/article/logging-developer-best-friend-implementation-net/cover.png"
isHighlight: false
createdAt: "2025-02-27T10:30:00Z"
---

## What is Logging?

Logging merupakan proses mencatat bentuk-bentuk event yang terjadi dalam aplikasi. Event dapat berbentuk pesan gagal, informasi alur aplikasi, query, dan lain sebagainya

## Purpose of Logging

- **Debugging**, pesan error akan dicatat dan memudahkan proses debugging serta tidak perlu reproduce ulang
- **Monitoring & Awareness**, Melihat aplikasi kita berjalan dengan semestinya atau tidak. Sebelum user melaporkan issue, kita sudah tahu terlebih dahulu. Selain itu juga dapat melihat error rate, api yang mulai melambat, background job yang gagal, atau data yang dikirim dari sistem lain yang gagal disimpan
- **Audit & Compliance**, audit sistem seperti perubahan data, perlu dilakukan agar tahu siapa yang melakukan perubahan dan kapan data berubah. Request yang masuk dan dari IP mana juga penting untuk diaudit

## Event Logging

Logging bukan hanya sekedar mencatat log yang error saja, tapi juga mencatat berbagai hal terkait alur proses pada sistem. Berikut event-event yang perlu dicatat:

- **Application Lifecycle**, waktu aplikasi hidup, berjalan, dan berhenti.
- **Request dan Response**, contoh request seperti user melakukan request transfer uang menggunakan QRIS, perlu catat request ID, nominal, tujuan dan lainnya. Untuk response misal proses sinkronisasi data pada sistem admin, jika gagal maupun berhasil perlu dicatat prosesnya dan user yang melakukan proses tersebut.
- **Error & Exception**, gagal simpan data, update data, kirim data, dan lainnya.
- **Event Bisnis**
- **Integration Event**, memanggil API external baik success maupun timeout.

## Event yang tidak boleh di Logging

Event seperti data password, pin, OTP, CVV, Secret Key, Token. Jika terpaksa di logging, perlu melakukan metode seperti mask,hash, atua partial saat menyimpan data tersebut.

## Level Logging

Logging juga punya tingkatan level. Sehingga kita bisa mengkategorikan level dari log yang kita buat dan menjadi lebih terorganisir

- **Trace**, info yang sangat detail dan hanya pada proses development saja
- **Debug**, info teknis dan hati-hati penggunaan di production
- **Information**, info normal untuk alur aplikasi
- **Warning**, ada proses yang masih berjalan tapi kurang ideal sehingga perlu diperhatikan
- **Error**, proses error tapi aplikasi masih tetap berjalan
- **Critical**, aplikasi down atau tidak bisa lanjut berjalan

## Logging pada .NET

.NET punya built in library yang memiliki performa tinggi dan loggin terstruktur yaitu ILogger dan banyak library eksternal yang disediakan. Library eksternal yang bisa digunakan dan dikombinasikan dengan berbagai tools:

- **Serilog**, banyak dipakai di project .NET dan memiliki loggin terstruktur (JSON)
- **OpenTelemetry**, standar terbaru dari .NET dapat memonitor HTTP request, DB Query, External API, Background job, Exception, dan Performance. Sekali setup di main code dapat otomatis tracking semua API yang dibuat.
- **SEQ**, mudah diimplementasi dan powerful dan biasanya dikombinasikan dengan serilog > SEQ
- **Application Insights (Azure)**
- **ELK Stack (Elasticsearch + Kibana)**, Dikombinasikan dengan serilog, cocok untuk log yang sangat besar dan multi service app, serta yang butuh dashboard custom
- **Grafana + Prometheus**, untuk metrics dan alerting, dipakai barengan dengan OpenTelemetry, dan dapat memonitor CPU, Memory, Request/sec, Error rate, dan Latency.

## Implementasi Logging di .NET

Implementasi Logger untuk mencatat informasi request yang masuk.

![](/assets/article/logging-developer-best-friend-implementation-net/logger-success.png)

Implementasi Logger untuk mencatat informasi error pada program.

![](/assets/article/logging-developer-best-friend-implementation-net/logger-error.png)
