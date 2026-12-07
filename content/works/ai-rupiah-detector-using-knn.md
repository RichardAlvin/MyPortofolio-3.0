---
title: "[AI] Rupiah Detector using K-NN"
category: AI
image: "/assets/work/rupiah-detector-knn/cover.png"
isHighlight: false
createdAt: "2025-03-15T10:30:00Z"
createdBy: "Richard Alvin"
---

## Summary Project

Proyek deteksi nilai rupiah pada uang kertas yang dibuat menggunakan bahasa python dalam tahap pembuatannya. Bahasa python dipilih dikarenakan terdapat library yang membantu dalam tahap pengerjaan seperti *opencv, skimage, matplotlib,* dan *numpy*. Deteksi dilakukan dengan cara mengambil gambar nominal pada nilai rupiah dan menggunakan metode morfologi, segmentasi, dan *thresholding* untuk disesuaikan dengan dengan data yang dilatih. Data yang dilatih, dibagi dalam 8 kategori dengan menggunakan metode K-NN untuk melatih data tersebut. Alasan penggunaan algoritma K-NN adalah karena algoritma K-NN lebih sederehana untuk dilakukan dibandingkan algoritma lainnya tetapi mampu untuk menghasilkan akurasi klasifikasi yang tidka buruk.

Tujuan dari proyek deteksi nilai rupiah pada uang kertas ini adalah untuk membantu peningkatan fasilitas pada bidang transportasi atau industri seperti menyortir uang secara otomatis atau dapat diimplementasi pada vending machine untuk mengetahui uang yang dimasukkan oleh pengguna.

## Algoritma K-NN

Algoritma *K-Nearest Neighbor* adalah algoritma *supervised learning*. *Supervised learning* adalah suatu metode pengklasifikasian dimana kita sudah memilijki data yang telah dikelompokkan atau dilabelkan terlenbih dahulu. Sedangkan untuk K-NN sendiri berfokus mengambil tetangga terdekat berdasarkan nilai K yang kita atur. Gambar dibawah merupakan ilustrasi cara kerja algoritma K-NN. pada gambar tersebut terdapat 15 data dan 1 data yang baru ditambahkan. Dapat terlihat, 15 data sudah ditraining terlebih dahulu sehingga sudah terklasifikasi menjadi 2 kubu. Saat data ke 16 dimasukkan dan jika K = 3, maka data ke 16 lebih condong ke arah kubu segitiga hijau. Namun apabila K = 7 maka akan menghasilkan data lebih condong ke bintang merah.

![](/assets/work/rupiah-detector-knn/knn-theory.png)

## Project Demo Explanation

Data gambar uang kami kumpulkan secara manual dengan memfoto uang dengan angle, brightness, keadaan uang, yang berbeda. Setelah itu, data kami kelompokkan dalam masing masing folder. Folder-folder tersebut kami olah agar setiap gambar menghasilkan nilai HSV (Hue Saturation Value). Nilai HSV tersebut kami representasikan dalam bentuk grafik seperti pada gambar dibawah.

![](/assets/work/rupiah-detector-knn/knn-demo.png)

Terlihat pada grafik tersebut, terdapat satu data uji berbentuk kotak hitam yang akan diklasifikasikan. Dengan metode K-NN kita tinggal mengecek jarak antara titik titik tersebut berdasarkan nilai K.
