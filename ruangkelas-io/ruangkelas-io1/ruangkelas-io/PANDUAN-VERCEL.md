# Panduan memasang RuangKelas.io di Vercel

Panduan ini untuk pemula. Ikuti urut dari atas. Total waktu sekitar 20 menit, di luar menunggu domain aktif.

Vercel gratis untuk penggunaan pribadi dan proyek percobaan. Untuk dipakai sebagai bisnis, periksa syarat paket di vercel.com/pricing.

## Bagian A. Persiapan (sekali saja)

1. **Pasang Node.js.** Unduh versi LTS dari https://nodejs.org lalu pasang seperti aplikasi biasa. Untuk mengeceknya, buka Terminal (Mac) atau Command Prompt (Windows), ketik `node -v`. Harus muncul angka 20 atau lebih.
2. **Buat akun GitHub** di https://github.com. GitHub adalah tempat menyimpan kode Anda, dan Vercel mengambil kode dari sana.
3. **Buat akun Vercel** di https://vercel.com dengan menekan **Continue with GitHub**.
4. **Pasang Git.** Unduh dari https://git-scm.com. Jika Anda tidak suka terminal, pasang **GitHub Desktop** dari https://desktop.github.com sebagai gantinya.

## Bagian B. Coba dulu di komputer sendiri

1. Ekstrak file `ruangkelas-io.zip`. Hasilnya folder `ruangkelas-io`.
2. Buka Terminal di dalam folder itu. Di Windows: buka folder, klik kolom alamat, ketik `cmd`, lalu Enter. Di Mac: klik kanan folder, pilih **New Terminal at Folder**.
3. Ketik perintah ini satu per satu:

```bash
npm install
npm run dev
```

4. Buka http://localhost:3000 di browser. Halaman RuangKelas.io harus muncul. Tekan `Ctrl + C` di terminal untuk berhenti.

## Bagian C. Isi nomor WhatsApp dan email Anda

Buka file `src/content/site.ts` dengan aplikasi teks apa saja (Notepad, VS Code). Cari tanda `GANTI` dan ubah:

- `whatsapp`: nomor Anda, diawali 62, tanpa tanda `+` dan tanpa angka 0 di depan. Contoh: `6281234567890`.
- `whatsappTampil`: tulisan nomor yang dilihat pengunjung.
- `email`: alamat email Anda.

Formulir "Minta demo" di bagian bawah halaman membuka WhatsApp ke nomor ini dengan pesan yang sudah terisi.

## Bagian D. Unggah ke GitHub

### Cara 1: pakai terminal

1. Di GitHub, tekan **+** di kanan atas lalu **New repository**. Beri nama `ruangkelas-io`, pilih **Private**, jangan centang apa pun, lalu **Create repository**.
2. Di terminal, di dalam folder proyek, ketik (ganti `NAMAANDA` dengan nama pengguna GitHub Anda):

```bash
git init
git add .
git commit -m "Versi pertama"
git branch -M main
git remote add origin https://github.com/NAMAANDA/ruangkelas-io.git
git push -u origin main
```

Jika diminta masuk, ikuti jendela login GitHub yang muncul.

### Cara 2: pakai GitHub Desktop

1. Buka GitHub Desktop, pilih **File > Add local repository**, lalu pilih folder `ruangkelas-io`. Jika muncul pesan bahwa folder belum menjadi repository, tekan **create a repository**.
2. Tekan **Commit to main**, lalu **Publish repository**. Pilih **Keep this code private**.

Folder `node_modules` dan `.next` tidak ikut terunggah. File `.gitignore` sudah mengaturnya.

## Bagian E. Pasang di Vercel

1. Buka https://vercel.com/new.
2. Cari repository `ruangkelas-io`, lalu tekan **Import**. Jika tidak muncul, tekan **Adjust GitHub App Permissions** dan izinkan Vercel melihat repository itu.
3. Di layar berikutnya, Vercel sudah mengenali **Framework Preset: Next.js**. Jangan ubah apa pun.
4. Tekan **Deploy** dan tunggu sekitar satu menit.
5. Setelah selesai, Anda mendapat alamat seperti `https://ruangkelas-io.vercel.app`. Alamat ini sudah bisa dibuka siapa saja.

Mulai sekarang, setiap kali Anda mengubah file lalu mengirimnya ke GitHub, Vercel memperbarui web secara otomatis. Dengan terminal:

```bash
git add .
git commit -m "Ubah nomor WhatsApp"
git push
```

Dengan GitHub Desktop: **Commit to main**, lalu **Push origin**.

## Bagian F. Pakai domain ruangkelas.io

1. **Beli domain.** Domain `.io` dijual di registrar seperti Namecheap, Cloudflare, atau GoDaddy, dan harganya per tahun. Periksa dulu apakah `ruangkelas.io` masih tersedia. Jika sudah dipakai orang lain, pilih nama lain.
2. Di Vercel, buka proyek Anda, pilih **Settings > Domains**, ketik `www.ruangkelas.io`, lalu **Add**.
3. Vercel menampilkan data DNS yang harus dipasang. Salin persis nilai yang tampil di layar Anda, jangan dari sumber lain. Biasanya berbentuk:
   - **CNAME** untuk `www`
   - **A record** untuk domain utama `ruangkelas.io`
4. Buka pengaturan DNS di registrar tempat Anda membeli domain, lalu tambahkan data itu.
5. Kembali ke Vercel. Tunggu sampai status berubah menjadi **Valid Configuration**. Biasanya beberapa menit, kadang sampai 24 jam. Sertifikat HTTPS (gembok) dipasang otomatis.
6. Tambahkan juga `ruangkelas.io` (tanpa www) dan pilih agar diarahkan ke `www.ruangkelas.io`.

## Jika ada masalah

| Masalah | Yang dilakukan |
| --- | --- |
| `npm` atau `node` tidak dikenali | Node.js belum terpasang atau terminal belum dibuka ulang. Pasang, tutup terminal, lalu buka lagi. |
| `npm install` gagal | Pastikan internet aktif dan Node.js versi 20 ke atas. Coba lagi. |
| Deploy di Vercel gagal | Buka tab **Deployments**, klik deploy yang gagal, lalu salin pesan merah di bagian **Build Logs**. Kirim ke saya. |
| Halaman tampil, tetapi nomor WhatsApp salah | Ubah `src/content/site.ts`, lalu kirim ulang ke GitHub. |
| Domain belum aktif | Tunggu hingga 24 jam. Periksa nilai DNS sama persis dengan yang Vercel tampilkan. |

## Langkah berikutnya, jika diperlukan

Halaman ini sudah lengkap sebagai situs promosi dan demo. Agar guru dan siswa benar-benar bisa masuk dan memakai kelas, perlu ditambah login, database, dan penyimpanan file. Jalur yang umum dipakai adalah Supabase untuk akun dan database, yang bisa dipasang bersama Vercel.

## Bagian G. Memperbarui situs yang sudah online dengan versi baru

Cara ini dipakai kalau Anda menerima zip baru, padahal repo GitHub masih berisi versi lama. Ada berkas lama yang sudah tidak dipakai, jadi folder `src` harus dikosongkan dulu supaya tidak ada sisa yang membuat Vercel gagal membangun situs.

1. Buka repo Anda di GitHub, lalu klik folder **src**.
2. Klik tombol tiga titik di kanan atas, pilih **Delete directory**, lalu **Commit changes**. Vercel akan mencoba membangun situs dan gagal. Itu normal, situs yang sedang online tetap aman.
3. Ekstrak zip baru. Di halaman utama repo, klik **Add file**, lalu **Upload files**.
4. Seret **semua isi** folder hasil ekstrak ke halaman itu (termasuk folder `src`), lalu klik **Commit changes**.
5. Tunggu sekitar 1 sampai 2 menit. Vercel membangun ulang dan situs memakai versi baru.

Kalau nanti Anda menyambungkan GitHub ke Claude, pembaruan seperti ini bisa dikirim langsung tanpa langkah di atas.
