# Cinematic Prompt Engine (versi sendiri)

Bikin prompt video AI dari **judul/deskripsi** atau dari **video referensi**, untuk beberapa model video (Seedance, Kling, Runway, Wan, Hailuo, Luma). Jalan di HP (Termux), Ubuntu, atau VM. Tanpa dependensi, cukup Node 18+.

AI yang dipakai: **Qwen (Alibaba Model Studio)** atau penyedia lain yang kompatibel OpenAI. Kamu isi API key sendiri di menu Pengaturan.

## Pasang di Termux (Android)
```
pkg update
pkg install nodejs git
git clone https://github.com/yonkibow-jpg/vhmspromptvideo
cd vhmspromptvideo
node server.js
```
Buka browser ke `http://127.0.0.1:8787`, lalu **Pengaturan → Penyedia AI**: pilih Qwen, tempel API key, klik **Simpan & pakai ini**, lalu **Tes koneksi**.

## Pasang di Ubuntu / VM
```
sudo apt install nodejs git      # butuh Node 18+ (cek: node -v)
git clone https://github.com/yonkibow-jpg/vhmspromptvideo
cd vhmspromptvideo
node server.js
```
Dibuka dari perangkat lain di jaringan yang sama? Wajib pakai token:
```
HOST=0.0.0.0 ACCESS_TOKEN=isi-kata-rahasia-panjang node server.js
```
lalu buka `http://ALAMAT-VM:8787/?token=isi-kata-rahasia-panjang` satu kali. Tanpa `ACCESS_TOKEN`, server menolak jalan kalau `HOST` bukan localhost.

## Catatan
- API key disimpan di `data/config.json` (hanya bisa dibaca pemilik file), tidak pernah dikirim ke browser, dan folder `data/` tidak ikut git. Jangan pernah commit key.
- Proyek disimpan di `data/db`. Backup = salin folder `data`.
- Kalau penyedia utama kena limit, aplikasi otomatis coba penyedia lain yang sudah punya key.
- **Belum terbukti** dengan Qwen asli: apakah model membaca gambar dan membalas JSON yang rapi, alamat server, dan batas gambar. Tes otomatis memakai penyedia tiruan. Kalau error, laporkan pesan errornya (jangan sertakan key).
- Pemakaian AI ditagih ke akun penyedia kamu sendiri.
- Hasil prompt belum diuji ke generator video sungguhan.
