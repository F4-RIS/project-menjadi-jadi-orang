# 🌙 Sambung Al-Qur'an

Game web untuk anak SD: melanjutkan kata dalam ayat Al-Qur'an (Al-Fatihah dan Juz 30).

## Fitur
- Level 🐣 Mudah (2 pilihan) dan 🦁 Biasa (4 pilihan)
- Maksimal 10 soal per ronde, dengan bintang dan bilah progres
- Terjemahan dan audio ayat setelah menjawab
- Bisa dimainkan offline setelah dibuka sekali (audio tetap perlu internet)

## Cara bermain
1. Pilih surah dan level, lalu tekan **Mulai bermain**.
2. Baca potongan ayat, lalu pilih kata selanjutnya.
3. Dengarkan ayatnya, lalu tekan **Lanjut**.

## Isi repository
| File | Fungsi |
|---|---|
| `index.html` | Tampilan dan logika permainan |
| `sw.js` | Menyimpan data untuk mode offline |
| `README.md` | Penjelasan proyek |

## Cara memasang di GitHub Pages
1. Buat repository **Public**, misalnya `sambung-alquran`.
2. Unggah ketiga file di atas, lalu **Commit changes**.
3. Buka **Settings → Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu **Save**.
4. Tunggu beberapa menit, lalu buka `https://USERNAME.github.io/sambung-alquran/`.

## Mode offline
Buka game sekali saat online dan tunggu tulisan **"✓ Siap dimainkan offline"**.

Setelah mengubah `index.html`, naikkan versi di `sw.js` (misalnya `sambung-alquran-v4` menjadi `sambung-alquran-v5`) agar perangkat mengambil versi baru.

## Sumber data
Teks Arab, terjemahan, dan audio diambil dari [equran.id](https://equran.id).

> Mohon cocokkan ayat dengan mushaf dan dampingi anak saat belajar. Jika menemukan kesalahan, laporkan melalui menu **Issues**.
