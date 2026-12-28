import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Katalog 52shuku";
const SUMMARY = "Katalog 10.256 novel GL dari 52shuku, 22 Okt 2015 – 27 Des 2026, dibagi ke 23 rak tanggal dan 209 rak tag.";
const HEAD = "Rak Novel GL";
const SUB = "10.256 novel · 22 Okt 2015 – 27 Des 2026 · 23 rak tanggal · 209 rak tag";
const INFO: { total: number; range: string; shelves: number; tagShelves: number; counted: number; top: [string, number][] } | null = {"total": 10256, "range": "22 Okt 2015 – 27 Des 2026", "shelves": 23, "tagShelves": 209, "counted": 10256, "top": [["Masuk ke dunia novel", 450], ["Yuri modern · Dunia hiburan", 447], ["Yuri zaman kuno", 447], ["Manis dan dimanja", 438], ["Yuri modern", 437], ["Yuri modern · Cinta pada satu orang", 435], ["Cinta pada satu orang", 430], ["Yuri modern · Manis dan dimanja", 429], ["Kehidupan sekolah", 428], ["Melintasi waktu · Zaman kuno", 422], ["Jodoh yang serasi", 417], ["Dua tokoh sama-sama kuat", 407], ["Manis dan dimanja · Cinta pada satu orang", 394], ["Sistem", 390], ["Melintasi waktu · Yuri modern", 388], ["Manis dan dimanja · Masuk ke dunia novel", 381]]};
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":true},{"key":"r01","title":"Rak 01","sub":"#1–#476 · 31 Jul – 27 Des 2026","url":"/52shuku/52shuku-rak-01/","current":false},{"key":"r02","title":"Rak 02","sub":"#477–#921 · 14 Mar – 31 Jul 2026","url":"/52shuku/52shuku-rak-02/","current":false},{"key":"r03","title":"Rak 03","sub":"#922–#1366 · 5 Nov 2025 – 14 Mar 2026","url":"/52shuku/52shuku-rak-03/","current":false},{"key":"r04","title":"Rak 04","sub":"#1367–#1811 · 6 Agu – 2 Nov 2025","url":"/52shuku/52shuku-rak-04/","current":false},{"key":"r05","title":"Rak 05","sub":"#1812–#2256 · 9 Mei – 6 Agu 2025","url":"/52shuku/52shuku-rak-05/","current":false},{"key":"r06","title":"Rak 06","sub":"#2257–#2701 · 4 Jan – 9 Mei 2025","url":"/52shuku/52shuku-rak-06/","current":false},{"key":"r07","title":"Rak 07","sub":"#2702–#3146 · 21 Okt 2024 – 4 Jan 2025","url":"/52shuku/52shuku-rak-07/","current":false},{"key":"r08","title":"Rak 08","sub":"#3147–#3591 · 8 Mei – 21 Okt 2024","url":"/52shuku/52shuku-rak-08/","current":false},{"key":"r09","title":"Rak 09","sub":"#3592–#4036 · 18 Jan – 8 Mei 2024","url":"/52shuku/52shuku-rak-09/","current":false},{"key":"r10","title":"Rak 10","sub":"#4037–#4481 · 18 Agu 2023 – 17 Jan 2024","url":"/52shuku/52shuku-rak-10/","current":false},{"key":"r11","title":"Rak 11","sub":"#4482–#4926 · 13 Mei – 18 Agu 2023","url":"/52shuku/52shuku-rak-11/","current":false},{"key":"r12","title":"Rak 12","sub":"#4927–#5371 · 8 Okt 2022 – 12 Mei 2023","url":"/52shuku/52shuku-rak-12/","current":false},{"key":"r13","title":"Rak 13","sub":"#5372–#5816 · 21 Mar – 8 Okt 2022","url":"/52shuku/52shuku-rak-13/","current":false},{"key":"r14","title":"Rak 14","sub":"#5817–#6261 · 23 Okt 2021 – 21 Mar 2022","url":"/52shuku/52shuku-rak-14/","current":false},{"key":"r15","title":"Rak 15","sub":"#6262–#6706 · 6 Mei – 23 Okt 2021","url":"/52shuku/52shuku-rak-15/","current":false},{"key":"r16","title":"Rak 16","sub":"#6707–#7151 · 3 Nov 2020 – 6 Mei 2021","url":"/52shuku/52shuku-rak-16/","current":false},{"key":"r17","title":"Rak 17","sub":"#7152–#7596 · 11 Mei – 3 Nov 2020","url":"/52shuku/52shuku-rak-17/","current":false},{"key":"r18","title":"Rak 18","sub":"#7597–#8041 · 3 Sep 2019 – 11 Mei 2020","url":"/52shuku/52shuku-rak-18/","current":false},{"key":"r19","title":"Rak 19","sub":"#8042–#8486 · 14 Mar – 2 Sep 2019","url":"/52shuku/52shuku-rak-19/","current":false},{"key":"r20","title":"Rak 20","sub":"#8487–#8931 · 12 Okt 2018 – 14 Mar 2019","url":"/52shuku/52shuku-rak-20/","current":false},{"key":"r21","title":"Rak 21","sub":"#8932–#9376 · 3 Feb – 12 Okt 2018","url":"/52shuku/52shuku-rak-21/","current":false},{"key":"r22","title":"Rak 22","sub":"#9377–#9821 · 3 Agu 2017 – 2 Feb 2018","url":"/52shuku/52shuku-rak-22/","current":false},{"key":"r23","title":"Rak 23","sub":"#9822–#10256 · 22 Okt 2015 – 31 Jul 2017","url":"/52shuku/52shuku-rak-23/","current":false},{"key":"fav","title":"Rak Penulis Favorit","sub":"625 novel · JJWXC dan Fanqie","url":"/52shuku/52shuku-rak-penulis-favorit/","current":false},{"key":"liked","title":"Rak Penulis Paling Disukai","sub":"180 novel · JJWXC","url":"/52shuku/52shuku-rak-penulis-paling-disukai/","current":false},{"key":"tags","title":"Rak tag","sub":"209 rak menurut tag","url":"/#rak-tag","current":false}];
const TAG_SHELVES: { id: number; name: string; count: number; url: string }[] = [{"id": 0, "name": "Masuk ke dunia novel", "count": 450, "url": "/52shuku/52shuku-tag-000/"}, {"id": 1, "name": "Yuri modern · Dunia hiburan", "count": 447, "url": "/52shuku/52shuku-tag-001/"}, {"id": 2, "name": "Yuri zaman kuno", "count": 447, "url": "/52shuku/52shuku-tag-002/"}, {"id": 3, "name": "Manis dan dimanja", "count": 438, "url": "/52shuku/52shuku-tag-003/"}, {"id": 4, "name": "Yuri modern", "count": 437, "url": "/52shuku/52shuku-tag-004/"}, {"id": 5, "name": "Yuri modern · Cinta pada satu orang", "count": 435, "url": "/52shuku/52shuku-tag-005/"}, {"id": 6, "name": "Cinta pada satu orang", "count": 430, "url": "/52shuku/52shuku-tag-006/"}, {"id": 7, "name": "Yuri modern · Manis dan dimanja", "count": 429, "url": "/52shuku/52shuku-tag-007/"}, {"id": 8, "name": "Kehidupan sekolah", "count": 428, "url": "/52shuku/52shuku-tag-008/"}, {"id": 9, "name": "Melintasi waktu · Zaman kuno", "count": 422, "url": "/52shuku/52shuku-tag-009/"}, {"id": 10, "name": "Jodoh yang serasi", "count": 417, "url": "/52shuku/52shuku-tag-010/"}, {"id": 11, "name": "Dua tokoh sama-sama kuat", "count": 407, "url": "/52shuku/52shuku-tag-011/"}, {"id": 12, "name": "Manis dan dimanja · Cinta pada satu orang", "count": 394, "url": "/52shuku/52shuku-tag-012/"}, {"id": 13, "name": "Sistem", "count": 390, "url": "/52shuku/52shuku-tag-013/"}, {"id": 14, "name": "Melintasi waktu · Yuri modern", "count": 388, "url": "/52shuku/52shuku-tag-014/"}, {"id": 15, "name": "Manis dan dimanja · Masuk ke dunia novel", "count": 381, "url": "/52shuku/52shuku-tag-015/"}, {"id": 16, "name": "Rujuk kembali", "count": 378, "url": "/52shuku/52shuku-tag-016/"}, {"id": 17, "name": "Dunia hiburan · Manis dan dimanja", "count": 367, "url": "/52shuku/52shuku-tag-017/"}, {"id": 18, "name": "CEO keluarga kaya", "count": 364, "url": "/52shuku/52shuku-tag-018/"}, {"id": 19, "name": "Pasangan lebih muda", "count": 364, "url": "/52shuku/52shuku-tag-019/"}, {"id": 20, "name": "Tokoh utama uke", "count": 356, "url": "/52shuku/52shuku-tag-020/"}, {"id": 21, "name": "Saling seme", "count": 333, "url": "/52shuku/52shuku-tag-021/"}, {"id": 22, "name": "Jodoh yang serasi · Manis dan dimanja", "count": 324, "url": "/52shuku/52shuku-tag-022/"}, {"id": 23, "name": "Penyelamatan", "count": 313, "url": "/52shuku/52shuku-tag-023/"}, {"id": 24, "name": "Xianxia", "count": 307, "url": "/52shuku/52shuku-tag-024/"}, {"id": 25, "name": "Tokoh utama seme", "count": 306, "url": "/52shuku/52shuku-tag-025/"}, {"id": 26, "name": "Lintas dunia cepat", "count": 296, "url": "/52shuku/52shuku-tag-026/"}, {"id": 27, "name": "Kisah gaib", "count": 287, "url": "/52shuku/52shuku-tag-027/"}, {"id": 28, "name": "Manis dan dimanja · Lintas dunia cepat", "count": 267, "url": "/52shuku/52shuku-tag-028/"}, {"id": 29, "name": "Melintasi waktu · Masuk ke dunia novel", "count": 255, "url": "/52shuku/52shuku-tag-029/"}, {"id": 30, "name": "Wanita dewasa anggun", "count": 248, "url": "/52shuku/52shuku-tag-030/"}, {"id": 31, "name": "Kehidupan kota", "count": 245, "url": "/52shuku/52shuku-tag-031/"}, {"id": 32, "name": "Cinta pada satu orang · Jodoh yang serasi", "count": 244, "url": "/52shuku/52shuku-tag-032/"}, {"id": 33, "name": "Musuh yang jadi kekasih", "count": 242, "url": "/52shuku/52shuku-tag-033/"}, {"id": 34, "name": "Manis dan dimanja · ABO", "count": 237, "url": "/52shuku/52shuku-tag-034/"}, {"id": 35, "name": "Tokoh pendukung wanita", "count": 237, "url": "/52shuku/52shuku-tag-035/"}, {"id": 36, "name": "Sistem · Lintas dunia cepat", "count": 234, "url": "/52shuku/52shuku-tag-036/"}, {"id": 37, "name": "Yuri modern · Kehidupan kota", "count": 234, "url": "/52shuku/52shuku-tag-037/"}, {"id": 38, "name": "Rujuk kembali · Cinta pada satu orang", "count": 225, "url": "/52shuku/52shuku-tag-038/"}, {"id": 39, "name": "ABO", "count": 224, "url": "/52shuku/52shuku-tag-039/"}, {"id": 40, "name": "Pasangan lebih muda · Manis dan dimanja", "count": 224, "url": "/52shuku/52shuku-tag-040/"}, {"id": 41, "name": "Wanita menyamar jadi pria", "count": 216, "url": "/52shuku/52shuku-tag-041/"}, {"id": 42, "name": "Dunia hiburan", "count": 215, "url": "/52shuku/52shuku-tag-042/"}, {"id": 43, "name": "Variety show", "count": 209, "url": "/52shuku/52shuku-tag-043/"}, {"id": 44, "name": "Dua tokoh sama-sama kuat · Manis dan dimanja", "count": 205, "url": "/52shuku/52shuku-tag-044/"}, {"id": 45, "name": "Yuri modern · Masuk ke dunia novel", "count": 202, "url": "/52shuku/52shuku-tag-045/"}, {"id": 46, "name": "Menyesal setelah ditinggal", "count": 201, "url": "/52shuku/52shuku-tag-046/"}, {"id": 47, "name": "Cinta diam-diam", "count": 200, "url": "/52shuku/52shuku-tag-047/"}, {"id": 48, "name": "Yuri zaman kuno · Manis dan dimanja", "count": 200, "url": "/52shuku/52shuku-tag-048/"}, {"id": 49, "name": "Ruang dimensi pribadi", "count": 195, "url": "/52shuku/52shuku-tag-049/"}, {"id": 50, "name": "Melahirkan anak", "count": 181, "url": "/52shuku/52shuku-tag-050/"}, {"id": 51, "name": "Terlahir kembali · Zaman kuno", "count": 175, "url": "/52shuku/52shuku-tag-051/"}, {"id": 52, "name": "Melintasi waktu · Sistem", "count": 170, "url": "/52shuku/52shuku-tag-052/"}, {"id": 53, "name": "Tokoh tumbal", "count": 168, "url": "/52shuku/52shuku-tag-053/"}, {"id": 54, "name": "Teman masa kecil", "count": 155, "url": "/52shuku/52shuku-tag-054/"}, {"id": 55, "name": "Melintasi waktu", "count": 152, "url": "/52shuku/52shuku-tag-055/"}, {"id": 56, "name": "Cinta penuh derita", "count": 148, "url": "/52shuku/52shuku-tag-056/"}, {"id": 57, "name": "Nikah dulu, cinta kemudian", "count": 143, "url": "/52shuku/52shuku-tag-057/"}, {"id": 58, "name": "Terlahir kembali · Dunia hiburan", "count": 131, "url": "/52shuku/52shuku-tag-058/"}, {"id": 59, "name": "Terlahir kembali · Yuri modern", "count": 131, "url": "/52shuku/52shuku-tag-059/"}, {"id": 60, "name": "Penggoda", "count": 130, "url": "/52shuku/52shuku-tag-060/"}, {"id": 61, "name": "Disukai semua orang", "count": 127, "url": "/52shuku/52shuku-tag-061/"}, {"id": 62, "name": "Kiamat", "count": 121, "url": "/52shuku/52shuku-tag-062/"}, {"id": 63, "name": "Misteri", "count": 117, "url": "/52shuku/52shuku-tag-063/"}, {"id": 64, "name": "Fanfiksi Harry Potter", "count": 108, "url": "/52shuku/52shuku-tag-064/"}, {"id": 65, "name": "Pasangan lebih muda · Yuri modern", "count": 108, "url": "/52shuku/52shuku-tag-065/"}, {"id": 66, "name": "Bunga di puncak (sosok dingin)", "count": 106, "url": "/52shuku/52shuku-tag-066/"}, {"id": 67, "name": "Masuk ke dunia novel · Sistem", "count": 105, "url": "/52shuku/52shuku-tag-067/"}, {"id": 68, "name": "Siaran langsung", "count": 105, "url": "/52shuku/52shuku-tag-068/"}, {"id": 69, "name": "Dua tokoh sama-sama kuat · Yuri modern", "count": 100, "url": "/52shuku/52shuku-tag-069/"}, {"id": 70, "name": "Cinta dan benci", "count": 98, "url": "/52shuku/52shuku-tag-070/"}, {"id": 71, "name": "Dunia hiburan · Rujuk kembali", "count": 95, "url": "/52shuku/52shuku-tag-071/"}, {"id": 72, "name": "Dunia kerja", "count": 95, "url": "/52shuku/52shuku-tag-072/"}, {"id": 73, "name": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "count": 95, "url": "/52shuku/52shuku-tag-073/"}, {"id": 74, "name": "Bertani dan membangun hidup", "count": 98, "url": "/52shuku/52shuku-tag-074/"}, {"id": 75, "name": "CEO dominan", "count": 94, "url": "/52shuku/52shuku-tag-075/"}, {"id": 76, "name": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "count": 93, "url": "/52shuku/52shuku-tag-076/"}, {"id": 77, "name": "Tokoh wanita kuat", "count": 90, "url": "/52shuku/52shuku-tag-077/"}, {"id": 78, "name": "Bangkit dari keterpurukan", "count": 87, "url": "/52shuku/52shuku-tag-078/"}, {"id": 79, "name": "Kekasih yang setia", "count": 87, "url": "/52shuku/52shuku-tag-079/"}, {"id": 80, "name": "Identitas rahasia", "count": 85, "url": "/52shuku/52shuku-tag-080/"}, {"id": 81, "name": "Pemalas", "count": 85, "url": "/52shuku/52shuku-tag-081/"}, {"id": 82, "name": "Pewaris sejati dan palsu", "count": 85, "url": "/52shuku/52shuku-tag-082/"}, {"id": 83, "name": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "count": 83, "url": "/52shuku/52shuku-tag-083/"}, {"id": 84, "name": "Hubungan kontrak", "count": 82, "url": "/52shuku/52shuku-tag-084/"}, {"id": 85, "name": "Antariksa", "count": 81, "url": "/52shuku/52shuku-tag-085/"}, {"id": 86, "name": "Terlahir kembali", "count": 81, "url": "/52shuku/52shuku-tag-086/"}, {"id": 87, "name": "Manis dan dimanja · Kehidupan sekolah", "count": 78, "url": "/52shuku/52shuku-tag-087/"}, {"id": 88, "name": "Yuri zaman kuno · Wanita menyamar jadi pria", "count": 73, "url": "/52shuku/52shuku-tag-088/"}, {"id": 89, "name": "Balas dendam", "count": 69, "url": "/52shuku/52shuku-tag-089/"}, {"id": 90, "name": "Yuri zaman kuno · Cinta pada satu orang", "count": 68, "url": "/52shuku/52shuku-tag-090/"}, {"id": 91, "name": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "count": 66, "url": "/52shuku/52shuku-tag-091/"}, {"id": 92, "name": "Terlahir kembali · Manis dan dimanja", "count": 66, "url": "/52shuku/52shuku-tag-092/"}, {"id": 93, "name": "Terlahir kembali · Masuk ke dunia novel", "count": 66, "url": "/52shuku/52shuku-tag-093/"}, {"id": 94, "name": "Kehilangan ingatan", "count": 65, "url": "/52shuku/52shuku-tag-094/"}, {"id": 95, "name": "Cinta pertama yang tak terlupakan", "count": 59, "url": "/52shuku/52shuku-tag-095/"}, {"id": 96, "name": "Hewan peliharaan lucu", "count": 59, "url": "/52shuku/52shuku-tag-096/"}, {"id": 97, "name": "Cinta pada satu orang · Masuk ke dunia novel", "count": 58, "url": "/52shuku/52shuku-tag-097/"}, {"id": 98, "name": "Kuliner", "count": 60, "url": "/52shuku/52shuku-tag-098/"}, {"id": 99, "name": "Ajang pencarian bakat", "count": 63, "url": "/52shuku/52shuku-tag-099/"}, {"id": 100, "name": "Permainan tanpa batas", "count": 57, "url": "/52shuku/52shuku-tag-100/"}, {"id": 101, "name": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "count": 56, "url": "/52shuku/52shuku-tag-101/"}, {"id": 102, "name": "Yuri modern · Rujuk kembali", "count": 55, "url": "/52shuku/52shuku-tag-102/"}, {"id": 103, "name": "Dunia persilatan", "count": 54, "url": "/52shuku/52shuku-tag-103/"}, {"id": 104, "name": "Zombie", "count": 54, "url": "/52shuku/52shuku-tag-104/"}, {"id": 105, "name": "Pengganti", "count": 51, "url": "/52shuku/52shuku-tag-105/"}, {"id": 106, "name": "Yuri modern · Kehidupan sekolah", "count": 51, "url": "/52shuku/52shuku-tag-106/"}, {"id": 107, "name": "Lidah tajam", "count": 47, "url": "/52shuku/52shuku-tag-107/"}, {"id": 108, "name": "Gim daring", "count": 45, "url": "/52shuku/52shuku-tag-108/"}, {"id": 109, "name": "Yuri modern · Tokoh utama uke", "count": 45, "url": "/52shuku/52shuku-tag-109/"}, {"id": 110, "name": "Nikah rahasia", "count": 44, "url": "/52shuku/52shuku-tag-110/"}, {"id": 111, "name": "Yuri zaman kuno · Yuri modern", "count": 44, "url": "/52shuku/52shuku-tag-111/"}, {"id": 112, "name": "Cerita era lampau", "count": 43, "url": "/52shuku/52shuku-tag-112/"}, {"id": 113, "name": "Dari zaman kuno ke masa kini", "count": 42, "url": "/52shuku/52shuku-tag-113/"}, {"id": 114, "name": "Fantasi Barat", "count": 41, "url": "/52shuku/52shuku-tag-114/"}, {"id": 115, "name": "Keduanya terlahir kembali", "count": 41, "url": "/52shuku/52shuku-tag-115/"}, {"id": 116, "name": "Cinta pada satu orang · Pasangan lebih muda", "count": 40, "url": "/52shuku/52shuku-tag-116/"}, {"id": 117, "name": "Anak kesayangan langit", "count": 39, "url": "/52shuku/52shuku-tag-117/"}, {"id": 118, "name": "Putri duyung", "count": 39, "url": "/52shuku/52shuku-tag-118/"}, {"id": 119, "name": "Guru dan murid", "count": 38, "url": "/52shuku/52shuku-tag-119/"}, {"id": 120, "name": "Intrik istana", "count": 36, "url": "/52shuku/52shuku-tag-120/"}, {"id": 121, "name": "Licik di balik senyum", "count": 36, "url": "/52shuku/52shuku-tag-121/"}, {"id": 122, "name": "Melintasi waktu · Kiamat dan antariksa", "count": 36, "url": "/52shuku/52shuku-tag-122/"}, {"id": 123, "name": "Nikah kilat", "count": 36, "url": "/52shuku/52shuku-tag-123/"}, {"id": 124, "name": "Yandere", "count": 36, "url": "/52shuku/52shuku-tag-124/"}, {"id": 125, "name": "Vampir", "count": 35, "url": "/52shuku/52shuku-tag-125/"}, {"id": 126, "name": "Era Republik Tiongkok", "count": 34, "url": "/52shuku/52shuku-tag-126/"}, {"id": 127, "name": "Kencan daring", "count": 34, "url": "/52shuku/52shuku-tag-127/"}, {"id": 128, "name": "Kultivasi", "count": 33, "url": "/52shuku/52shuku-tag-128/"}, {"id": 129, "name": "Terlahir kembali · Kiamat dan antariksa", "count": 31, "url": "/52shuku/52shuku-tag-129/"}, {"id": 130, "name": "Intrik kekuasaan", "count": 29, "url": "/52shuku/52shuku-tag-130/"}, {"id": 131, "name": "Yuri modern · Sistem", "count": 28, "url": "/52shuku/52shuku-tag-131/"}, {"id": 132, "name": "Melintasi waktu · ABO", "count": 27, "url": "/52shuku/52shuku-tag-132/"}, {"id": 133, "name": "Robot tempur", "count": 27, "url": "/52shuku/52shuku-tag-133/"}, {"id": 134, "name": "Siluman rubah", "count": 27, "url": "/52shuku/52shuku-tag-134/"}, {"id": 135, "name": "Reuni setelah lama berpisah", "count": 26, "url": "/52shuku/52shuku-tag-135/"}, {"id": 136, "name": "Dunia pascakiamat tandus", "count": 25, "url": "/52shuku/52shuku-tag-136/"}, {"id": 137, "name": "Kepribadian ganda", "count": 25, "url": "/52shuku/52shuku-tag-137/"}, {"id": 138, "name": "Manis dan dimanja · Sistem", "count": 25, "url": "/52shuku/52shuku-tag-138/"}, {"id": 139, "name": "Melintasi waktu · Wanita menyamar jadi pria", "count": 23, "url": "/52shuku/52shuku-tag-139/"}, {"id": 140, "name": "Metafisika", "count": 23, "url": "/52shuku/52shuku-tag-140/"}, {"id": 141, "name": "Guru", "count": 22, "url": "/52shuku/52shuku-tag-141/"}, {"id": 142, "name": "Manis dan dimanja · CEO keluarga kaya", "count": 22, "url": "/52shuku/52shuku-tag-142/"}, {"id": 143, "name": "Dokter", "count": 21, "url": "/52shuku/52shuku-tag-143/"}, {"id": 144, "name": "Fantasi oriental", "count": 21, "url": "/52shuku/52shuku-tag-144/"}, {"id": 145, "name": "Manis dan dimanja · Xianxia", "count": 21, "url": "/52shuku/52shuku-tag-145/"}, {"id": 146, "name": "Berganti jenis kelamin", "count": 20, "url": "/52shuku/52shuku-tag-146/"}, {"id": 147, "name": "Lintas anime", "count": 20, "url": "/52shuku/52shuku-tag-147/"}, {"id": 148, "name": "Melintasi waktu · Melahirkan anak", "count": 20, "url": "/52shuku/52shuku-tag-148/"}, {"id": 149, "name": "Esports", "count": 19, "url": "/52shuku/52shuku-tag-149/"}, {"id": 150, "name": "Fanfiksi Naruto", "count": 19, "url": "/52shuku/52shuku-tag-150/"}, {"id": 151, "name": "Fanfiksi Prince of Tennis", "count": 19, "url": "/52shuku/52shuku-tag-151/"}, {"id": 152, "name": "Investigasi kriminal", "count": 19, "url": "/52shuku/52shuku-tag-152/"}, {"id": 153, "name": "Tukar jiwa", "count": 19, "url": "/52shuku/52shuku-tag-153/"}, {"id": 154, "name": "Membaca pikiran", "count": 18, "url": "/52shuku/52shuku-tag-154/"}, {"id": 155, "name": "Mengelola usaha", "count": 18, "url": "/52shuku/52shuku-tag-155/"}, {"id": 156, "name": "Dunia hiburan Korea", "count": 17, "url": "/52shuku/52shuku-tag-156/"}, {"id": 157, "name": "Manis dan dimanja · Tokoh utama uke", "count": 17, "url": "/52shuku/52shuku-tag-157/"}, {"id": 158, "name": "Yuri modern · CEO keluarga kaya", "count": 17, "url": "/52shuku/52shuku-tag-158/"}, {"id": 159, "name": "Dunia perempuan berkuasa", "count": 16, "url": "/52shuku/52shuku-tag-159/"}, {"id": 160, "name": "Dibenci semua orang", "count": 15, "url": "/52shuku/52shuku-tag-160/"}, {"id": 161, "name": "Terlahir kembali · Sistem", "count": 15, "url": "/52shuku/52shuku-tag-161/"}, {"id": 162, "name": "Idola", "count": 14, "url": "/52shuku/52shuku-tag-162/"}, {"id": 163, "name": "Kesayangan semua orang", "count": 14, "url": "/52shuku/52shuku-tag-163/"}, {"id": 164, "name": "Manis dan dimanja · Bertani dan membangun hidup", "count": 14, "url": "/52shuku/52shuku-tag-164/"}, {"id": 165, "name": "Cthulhu", "count": 13, "url": "/52shuku/52shuku-tag-165/"}, {"id": 166, "name": "Fanfiksi Impian Paviliun Merah", "count": 13, "url": "/52shuku/52shuku-tag-166/"}, {"id": 167, "name": "Olahraga", "count": 13, "url": "/52shuku/52shuku-tag-167/"}, {"id": 168, "name": "Seleb internet", "count": 13, "url": "/52shuku/52shuku-tag-168/"}, {"id": 169, "name": "Sentinel dan Guide", "count": 12, "url": "/52shuku/52shuku-tag-169/"}, {"id": 170, "name": "Terlahir kembali · Bertani dan membangun hidup", "count": 12, "url": "/52shuku/52shuku-tag-170/"}, {"id": 171, "name": "Terlahir kembali · Wanita menyamar jadi pria", "count": 12, "url": "/52shuku/52shuku-tag-171/"}, {"id": 172, "name": "Dunia mode", "count": 11, "url": "/52shuku/52shuku-tag-172/"}, {"id": 173, "name": "Fanfiksi Detektif Conan", "count": 11, "url": "/52shuku/52shuku-tag-173/"}, {"id": 174, "name": "Membangun infrastruktur", "count": 11, "url": "/52shuku/52shuku-tag-174/"}, {"id": 175, "name": "Lintas film Barat", "count": 10, "url": "/52shuku/52shuku-tag-175/"}, {"id": 176, "name": "Zaman purba mitologis", "count": 10, "url": "/52shuku/52shuku-tag-176/"}, {"id": 177, "name": "Intrik rumah tangga bangsawan", "count": 9, "url": "/52shuku/52shuku-tag-177/"}, {"id": 178, "name": "Juara kelas", "count": 8, "url": "/52shuku/52shuku-tag-178/"}, {"id": 179, "name": "Merebut paksa", "count": 8, "url": "/52shuku/52shuku-tag-179/"}, {"id": 180, "name": "Terlahir kembali · Balas dendam", "count": 8, "url": "/52shuku/52shuku-tag-180/"}, {"id": 181, "name": "Ujian kekaisaran", "count": 8, "url": "/52shuku/52shuku-tag-181/"}, {"id": 182, "name": "Bangsa serangga", "count": 7, "url": "/52shuku/52shuku-tag-182/"}, {"id": 183, "name": "Pengacara", "count": 7, "url": "/52shuku/52shuku-tag-183/"}, {"id": 184, "name": "Putri mahkota dan istana", "count": 295, "url": "/52shuku/52shuku-tag-184/"}, {"id": 185, "name": "Panglima dan masa perang", "count": 46, "url": "/52shuku/52shuku-tag-185/"}, {"id": 186, "name": "Perjodohan", "count": 29, "url": "/52shuku/52shuku-tag-186/"}, {"id": 187, "name": "Pura-pura pacaran", "count": 9, "url": "/52shuku/52shuku-tag-187/"}, {"id": 188, "name": "Mengasuh anak", "count": 7, "url": "/52shuku/52shuku-tag-188/"}, {"id": 189, "name": "Iblis dan aliran lurus", "count": 38, "url": "/52shuku/52shuku-tag-189/"}, {"id": 190, "name": "Kakak dan adik tingkat", "count": 38, "url": "/52shuku/52shuku-tag-190/"}, {"id": 191, "name": "Surat dan buku harian", "count": 15, "url": "/52shuku/52shuku-tag-191/"}, {"id": 192, "name": "Naga dan phoenix", "count": 29, "url": "/52shuku/52shuku-tag-192/"}, {"id": 193, "name": "Peri, elf, dan penyihir", "count": 14, "url": "/52shuku/52shuku-tag-193/"}, {"id": 194, "name": "Dunia mimpi", "count": 8, "url": "/52shuku/52shuku-tag-194/"}, {"id": 195, "name": "Pembunuh bayaran", "count": 7, "url": "/52shuku/52shuku-tag-195/"}, {"id": 196, "name": "Survival hutan belantara", "count": 7, "url": "/52shuku/52shuku-tag-196/"}, {"id": 197, "name": "Taois dan pemburu roh", "count": 16, "url": "/52shuku/52shuku-tag-197/"}, {"id": 198, "name": "Menulis dan dunia sastra", "count": 20, "url": "/52shuku/52shuku-tag-198/"}, {"id": 199, "name": "Siluman ular", "count": 25, "url": "/52shuku/52shuku-tag-199/"}, {"id": 200, "name": "Dunia bawah", "count": 10, "url": "/52shuku/52shuku-tag-200/"}, {"id": 201, "name": "Dewa langit", "count": 8, "url": "/52shuku/52shuku-tag-201/"}, {"id": 202, "name": "Sakit-sakitan", "count": 45, "url": "/52shuku/52shuku-tag-202/"}, {"id": 203, "name": "Masuk game dan NPC", "count": 13, "url": "/52shuku/52shuku-tag-203/"}, {"id": 204, "name": "Manusia dan hantu", "count": 15, "url": "/52shuku/52shuku-tag-204/"}, {"id": 205, "name": "Menyelamatkan tokoh antagonis", "count": 9, "url": "/52shuku/52shuku-tag-205/"}, {"id": 206, "name": "Pengawal", "count": 9, "url": "/52shuku/52shuku-tag-206/"}, {"id": 207, "name": "Dua kerajaan bermusuhan", "count": 14, "url": "/52shuku/52shuku-tag-207/"}, {"id": 208, "name": "Kafe, toko buku, kedai teh, dan toko kue", "count": 16, "url": "/52shuku/52shuku-tag-208/"}];
const ADDED_GROUPS: { title: string; names: string[] }[] = [{"title": "Istana, perang, dan kerajaan", "names": ["Putri mahkota dan istana", "Panglima dan masa perang", "Dua kerajaan bermusuhan", "Pengawal"]}, {"title": "Perjodohan, sandiwara, dan asuhan", "names": ["Perjodohan", "Pura-pura pacaran", "Mengasuh anak", "Kakak dan adik tingkat"]}, {"title": "Kedai dan dapur", "names": ["Kafe, toko buku, kedai teh, dan toko kue"]}, {"title": "Sekte, siluman, dan makhluk", "names": ["Iblis dan aliran lurus", "Taois dan pemburu roh", "Siluman ular", "Naga dan phoenix", "Peri, elf, dan penyihir", "Dunia bawah", "Dewa langit", "Manusia dan hantu"]}, {"title": "Surat, mimpi, dan tubuh", "names": ["Surat dan buku harian", "Dunia mimpi", "Sakit-sakitan"]}, {"title": "Profesi dan karya", "names": ["Pembunuh bayaran", "Menulis dan dunia sastra"]}, {"title": "Alam liar, gim, dan antagonis", "names": ["Survival hutan belantara", "Masuk game dan NPC", "Menyelamatkan tokoh antagonis"]}];
const TAGS: string[] = [];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [];

const INK = "#1f3b3a";
const PAPER = "#fbfefd";
const TEAL = "#0f9d94";
const TEAL_D = "#0b6f6a";
const CORAL = "#ff7a6b";
const CORAL_D = "#e2554a";
const FONT = "'Hiragino Sans', 'Noto Sans JP', 'Noto Sans', system-ui, -apple-system, 'Segoe UI', sans-serif";
const DISPLAY = "'Arial Black', 'Hiragino Sans', 'Noto Sans JP', system-ui, sans-serif";
const SITE = "https://www.52shuku.net/gl/";
const BATCH = 30;
const UNUSED: CSSProperties | null = null;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
const STATUS = ["Tamat", "Tamat + cerita sampingan", "Cerita sampingan", "Masih berlanjut", "Tidak diketahui"];

const PALETTE: { bg: string; fg: string; spine: string; accent: string }[] = [
  { bg: "#0b6f6a", fg: "#ffffff", spine: "#074f4b", accent: "#ffd2ca" },
  { bg: "#0f9d94", fg: "#ffffff", spine: "#0b6f6a", accent: "#ffe9e4" },
  { bg: "#5cc8bf", fg: "#0a3f3c", spine: "#3aa79f", accent: "#ffffff" },
  { bg: "#e2554a", fg: "#ffffff", spine: "#b33d34", accent: "#d9f5f1" },
  { bg: "#ff7a6b", fg: "#ffffff", spine: "#e2554a", accent: "#ffffff" },
  { bg: "#ffa99d", fg: "#6e241d", spine: "#f08a7d", accent: "#ffffff" },
  { bg: "#14857e", fg: "#ffffff", spine: "#0b5f5a", accent: "#ffd2ca" },
  { bg: "#f26a5c", fg: "#ffffff", spine: "#cf4f43", accent: "#d9f5f1" },
  { bg: "#0d7d77", fg: "#ffffff", spine: "#085550", accent: "#ffe9e4" },
];

type Book = {
  n: number; ti: string; tz: string; a: string; st: string; tags: number[]; tagNames: string[];
  date: string; dateShort: string; likes: number; pages: string; syn: string; url: string; g: number; c: number;
  hay: string;
};

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

function fmtDate(d: string): string {
  const y = "20" + d.slice(0, 2), m = parseInt(d.slice(2, 4), 10), day = parseInt(d.slice(4, 6), 10);
  return day + " " + (MONTHS[m - 1] || "") + " " + y;
}

function fmtNum(n: number): string {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

const BOOKS: Book[] = ROWS.map((r, i) => {
  const tags = r[4] ? r[4].split(".").map((x) => parseInt(x, 10)) : [];
  const tagNames = tags.map((t) => TAGS[t] || "");
  const g = r[4] === "" ? GENRES.length : 0;
  const tz = r[1] === 0 ? r[0] : r[1];
  const h = hash(tz + r[2]);
  const base = g * 2 + (h % 2);
  const c = h % 7 === 0 ? (g * 2 + 1 + ((h >> 3) % 2)) % PALETTE.length : base % PALETTE.length;
  return {
    n: i + 1, ti: r[0], tz, a: r[2], st: STATUS[r[3]] || STATUS[4], tags, tagNames,
    date: fmtDate(r[5]), dateShort: fmtDate(r[5]).replace(/^\d+ /, ""), likes: r[6],
    pages: typeof r[7] === "number" && r[7] > 0 ? fmtNum(r[7]) : "?",
    syn: r[8], url: SITE + r[9] + ".html", g: 0, c,
    hay: (r[0] + " " + tz + " " + r[2] + " " + tagNames.join(" ")).toLowerCase(),
  };
});
// genre index is carried in a parallel array to keep rows compact
const GS: number[] = [];
BOOKS.forEach((b, i) => { b.g = GS[i]; b.c = (GS[i] * 2 + (hash(b.tz + b.a) % 2) + (hash(b.tz) % 9 === 0 ? 1 : 0)) % PALETTE.length; });

function coverFont(t: string): number {
  const n = t.length;
  if (n <= 14) return 17;
  if (n <= 26) return 15;
  if (n <= 42) return 13;
  if (n <= 64) return 11.5;
  return 10.5;
}

function Cover({ b, big }: { b: Book; big?: boolean }) {
  const p = PALETTE[b.c];
  return (
    <div className={"bk-cover" + (big ? " big" : "")} style={{ background: p.bg, color: p.fg }}>
      <div className="bk-spine" style={{ background: p.spine }} />
      <div className="bk-shine" />
      <div className="bk-ct" style={{ fontSize: big ? coverFont(b.ti) + 5 : coverFont(b.ti) }}>{b.ti}</div>
      <div className="bk-ca" style={{ borderTopColor: p.accent }}>{b.a}</div>
      <div className="bk-cg" style={{ background: p.accent, color: p.spine }}>{GENRES[b.g]}</div>
    </div>
  );
}

function ShelfNav() {
  const [open, setOpen] = useState(false);
  const cur = NAV.find((x) => x.current);
  return (
    <div className="bk-nav">
      <button type="button" className="bk-navbtn" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span>📚 {cur ? cur.title : "Rak"} · pindah rak</span><span>{open ? "▲" : "▼"}</span>
      </button>
      {open ? (
        <div className="bk-navlist">
          {NAV.map((x) => x.current
            ? <span key={x.key} className="bk-navitem cur">{x.title}<small>{x.sub}</small></span>
            : x.url
              ? <a key={x.key} className="bk-navitem" href={withBase(x.url)}>{x.title}<small>{x.sub}</small></a>
              : <span key={x.key} className="bk-navitem">{x.title}<small>{x.sub}</small></span>)}
        </div>
      ) : null}
    </div>
  );
}

function Detail({ b, onClose, dref }: { b: Book; onClose: () => void; dref: (el: HTMLDivElement | null) => void }) {
  useEffect(() => {
    const f = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", f);
    return () => window.removeEventListener("keydown", f);
  }, [onClose]);
  return (
    <div ref={dref} className="bk-detail" role="region" aria-label={"Detail novel " + b.ti}>
      <div className="bk-dhead">
        <span className="bk-dlbl">Detail novel</span>
        <button type="button" className="bk-close" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
      </div>
      <div className="bk-dtop">
        <div className="bk-dcover"><Cover b={b} big /></div>
        <div className="bk-dinfo">
          <div className="bk-dti">{b.ti}</div>
          <div className="bk-dtz">{b.tz}</div>
          <div className="bk-dmeta"><b>Penulis:</b> {b.a}</div>
          <div className="bk-dmeta"><b>Status:</b> {b.st}</div>
          <div className="bk-dmeta"><b>Genre:</b> {GENRES[b.g] || "Lainnya"}</div>
          <div className="bk-dmeta"><b>Tanggal:</b> {b.date}</div>
          <div className="bk-dmeta"><b>Jumlah halaman:</b> {b.pages === "?" ? "tidak diketahui" : b.pages + " halaman"}</div>
          <div className="bk-dmeta"><b>Suka:</b> ♥ {fmtNum(b.likes)}</div>
        </div>
      </div>
      {b.syn ? <div className="bk-syn"><div className="bk-lbl">Sinopsis</div>{b.syn.split("\n").map((p, i) => p.trim() ? <p key={i} className="bk-synp">{p}</p> : null)}</div> : null}
      {b.tagNames.length ? (
        <div className="bk-dtags"><div className="bk-lbl">Tag</div>{b.tagNames.map((t, i) => <span key={i} className="bk-tag">{t}</span>)}</div>
      ) : null}
      <a className="bk-open" href={b.url} target="_blank" rel="noopener noreferrer">Buka di 52shuku ↗</a>
      <button type="button" className="bk-close bk-close2" onClick={onClose} aria-label="Tutup detail">✕ Tutup</button>
    </div>
  );
}

function BookTile({ b, onOpen, active }: { b: Book; onOpen: (b: Book) => void; active?: boolean }) {
  return (
    <button type="button" className={"bk-tile" + (active ? " on" : "")} onClick={() => onOpen(b)} aria-expanded={!!active} aria-label={(active ? "Tutup detail " : "Lihat detail ") + b.ti}>
      <Cover b={b} />
      <div className="bk-ti">{b.ti}</div>
      {b.tz !== b.ti ? <div className="bk-tz">{b.tz}</div> : null}
      <div className="bk-foot"><span>{b.pages} halaman</span><span className="bk-like">♥ {fmtNum(b.likes)}</span></div>
    </button>
  );
}

function Catalog() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState(-1);
  const [genre, setGenre] = useState(-1);
  const [shown, setShown] = useState(BATCH);
  const [selN, setSelN] = useState<number | null>(null);
  const sentinel = useRef<HTMLDivElement | null>(null);
  const shelfRef = useRef<HTMLDivElement | null>(null);
  const detailRef = useRef<HTMLDivElement | null>(null);
  const [cols, setCols] = useState(3);

  const tagOpts = useMemo(() => {
    const cnt = new Map<number, number>();
    BOOKS.forEach((b) => b.tags.forEach((t) => cnt.set(t, (cnt.get(t) || 0) + 1)));
    return [...cnt.entries()].sort((a, b) => b[1] - a[1]);
  }, []);

  const list = useMemo(() => {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return BOOKS.filter((b) =>
      (tag < 0 || b.tags.includes(tag)) &&
      (genre < 0 || b.g === genre) &&
      words.every((w) => b.hay.includes(w)));
  }, [q, tag, genre]);

  useEffect(() => { setShown(BATCH); setSelN(null); }, [q, tag, genre]);

  // column count of the shelf grid, so the detail card can be placed after the tapped book's row
  useEffect(() => {
    const measure = () => {
      const el = shelfRef.current;
      if (!el) return;
      try {
        const t = getComputedStyle(el).gridTemplateColumns || "";
        const n = t.split(" ").filter((x) => x && x !== "none").length;
        if (n > 0) setCols(n);
      } catch { /* keep previous */ }
    };
    measure();
    window.addEventListener("resize", measure);
    let ro: ResizeObserver | null = null;
    try {
      if (typeof ResizeObserver !== "undefined" && shelfRef.current) { ro = new ResizeObserver(measure); ro.observe(shelfRef.current); }
    } catch { ro = null; }
    return () => { window.removeEventListener("resize", measure); if (ro) ro.disconnect(); };
  }, [list.length > 0]);

  useEffect(() => {
    if (selN == null) return;
    const el = detailRef.current;
    if (!el) return;
    try { if (typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" }); } catch { /* ignore */ }
  }, [selN]);

  const toggle = (b: Book) => setSelN((cur) => (cur === b.n ? null : b.n));

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const f = () => { if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 900) setShown((s) => s + BATCH); };
      window.addEventListener("scroll", f);
      return () => window.removeEventListener("scroll", f);
    }
    const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) setShown((s) => s + BATCH); }, { rootMargin: "800px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [list]);

  const vis = list.slice(0, shown);
  const filtered = q.trim() !== "" || tag >= 0 || genre >= 0;
  return (
    <>
      <div className="bk-tools">
        <input className="bk-search" type="search" value={q} placeholder="Cari judul, penulis, atau tag…" aria-label="Cari novel"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setQ(e.target.value)} />
        <div className="bk-filters">
          <select className="bk-select" value={String(tag)} aria-label="Filter tag" onChange={(e: ChangeEvent<HTMLSelectElement>) => setTag(parseInt(e.target.value, 10))}>
            <option value="-1">Semua tag</option>
            {tagOpts.map(([t, c]) => <option key={t} value={String(t)}>{TAGS[t]} ({c})</option>)}
          </select>
          <select className="bk-select" value={String(genre)} aria-label="Filter genre sampul" onChange={(e: ChangeEvent<HTMLSelectElement>) => setGenre(parseInt(e.target.value, 10))}>
            <option value="-1">Semua genre</option>
            {GENRES.map((gname, i) => <option key={i} value={String(i)}>{gname}</option>)}
          </select>
          {filtered ? <button type="button" className="bk-reset" onClick={() => { setQ(""); setTag(-1); setGenre(-1); }}>Atur ulang</button> : null}
        </div>
        <div className="bk-count">{filtered ? fmtNum(list.length) + " novel cocok dari " + fmtNum(BOOKS.length) + " di rak ini" : fmtNum(BOOKS.length) + " novel di rak ini · urut dari yang terbaru"} · menampilkan {fmtNum(Math.min(shown, list.length))}</div>
      </div>
      {vis.length ? (
        <div ref={shelfRef} className="bk-shelf">
          {vis.map((b, i) => {
            const endRow = (i + 1) % cols === 0 || i === vis.length - 1;
            const rowStart = i - (i % cols);
            const chosen = endRow ? vis.slice(rowStart, i + 1).find((x) => x.n === selN) : undefined;
            return [
              <BookTile key={"t" + b.n} b={b} onOpen={toggle} active={b.n === selN} />,
              chosen ? <Detail key={"d" + chosen.n} b={chosen} onClose={() => setSelN(null)} dref={(el: HTMLDivElement | null) => { detailRef.current = el; }} /> : null,
            ];
          })}
        </div>
      ) : <div className="bk-none">Tidak ada novel yang cocok di rak ini. Coba kata lain, atau cari di rak lain lewat menu rak.</div>}
      {shown < list.length ? (
        <div className="bk-morewrap">
          <button type="button" className="bk-more" onClick={() => setShown((x) => x + BATCH)}>Muat lebih banyak ↓</button>
        </div>
      ) : null}
      <div ref={sentinel} className="bk-sentinel">{shown < list.length ? "Menampilkan " + fmtNum(Math.min(shown, list.length)) + " dari " + fmtNum(list.length) + " novel" : list.length ? "Akhir rak ini · " + fmtNum(list.length) + " novel" : ""}</div>
    </>
  );
}

function Home() {
  if (!INFO) return null;
  const shelves = NAV.filter((x) => x.key.startsWith("r"));
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>novel GL</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak tanggal</small></div>
        <div className="bk-stat"><b>{INFO.tagShelves}</b><small>rak tag</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.counted)}</b><small>dengan jumlah halaman</small></div>
      </div>
      <div className="bk-range">Rentang tanggal: {INFO.range} · diurutkan dari yang terbaru</div>
      <div className="bk-sect"><span>Tag terpopuler</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => {
        const shelf = TAG_SHELVES.find((item) => item.name === t);
        const cls = "bk-tag" + (i % 2 ? " coral" : "");
        return shelf
          ? <a key={t} className={cls} href={withBase(shelf.url)}>{t} · {fmtNum(c)}</a>
          : <span key={t} className={cls}>{t} · {fmtNum(c)}</span>;
      })}</div>
      <div className="bk-sect" id="rak-tag"><span>Rak tag</span><i /></div>
      <div className="bk-toc">
        {TAG_SHELVES.filter((shelf) => !ADDED_GROUPS.some((group) => group.names.includes(shelf.name))).map((shelf, i) => (
          <a key={shelf.id} href={withBase(shelf.url)}>
            <span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{shelf.name}</span>
            <small>{fmtNum(shelf.count)} novel</small>
          </a>
        ))}
      </div>
      {ADDED_GROUPS.map((group) => {
        const shelves = group.names.map((name) => TAG_SHELVES.find((shelf) => shelf.name === name)).filter((shelf): shelf is { id: number; name: string; count: number; url: string } => Boolean(shelf));
        if (!shelves.length) return null;
        return (
          <div key={group.title}>
            <div className="bk-sect"><span>{group.title}</span><i /></div>
            <div className="bk-toc">
              {shelves.map((shelf, i) => (
                <a key={shelf.id} href={withBase(shelf.url)}>
                  <span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{shelf.name}</span>
                  <small>{fmtNum(shelf.count)} novel</small>
                </a>
              ))}
            </div>
          </div>
        );
      })}
      <div className="bk-sect"><span>Rak katalog</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={withBase(x.url)}><span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-sect"><span>Cari novel</span><i /></div>
      <div className="bk-toc">
        <a href={withBase("/52shuku/52shuku-rak-penulis-favorit/")}><span className="bk-tocn" style={{ background: TEAL }}>Rak Penulis Favorit</span><small>625 novel · JJWXC dan Fanqie</small></a>
        <a href={withBase("/52shuku/52shuku-rak-penulis-paling-disukai/")}><span className="bk-tocn" style={{ background: CORAL }}>Rak Penulis Paling Disukai</span><small>180 novel · JJWXC</small></a>
        <a href={withBase("/52shuku/52shuku-cari-novel-mirip/")}><span className="bk-tocn" style={{ background: TEAL }}>Cari Novel Mirip</span><small>Tempel link atau ketik judul · 52shuku GL</small></a>
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka rak tanggal, rak tag, Rak Penulis Favorit, atau Rak Penulis Paling Disukai, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat sinopsis, tag, dan tombol buka di situs sumber. Kotak pencarian dan filter tag berlaku untuk rak yang sedang dibuka.
      </div>
    </>
  );
}

const CSS = [
  ".bk-root{font-family:" + FONT + ";color:" + INK + ";background-color:" + PAPER + ";background-image:radial-gradient(rgba(15,157,148,0.13) 1.4px, transparent 1.6px),radial-gradient(rgba(255,122,107,0.12) 1.2px, transparent 1.5px);background-size:18px 18px,18px 18px;background-position:0 0,9px 9px;padding:10px 8px 18px;border-radius:22px;display:flex;flex-direction:column;gap:12px}",
  ".bk-banner{position:relative;border-radius:26px;background:linear-gradient(135deg,#e3f8f5 0%,#ffffff 55%,#ffe9e4 100%);border:2px solid #bfe9e4;box-shadow:0 8px 22px rgba(15,157,148,0.14);padding:18px 18px 16px;overflow:hidden}",
  ".bk-banner:before{content:'';position:absolute;right:-40px;top:-50px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle,rgba(255,122,107,0.28) 0 38%,transparent 39%),radial-gradient(rgba(255,122,107,0.55) 2px,transparent 2.5px);background-size:100% 100%,10px 10px;pointer-events:none}",
  ".bk-banner:after{content:'';position:absolute;left:-30px;bottom:-60px;width:150px;height:150px;border-radius:50%;border:3px dashed rgba(15,157,148,0.35);pointer-events:none}",
  ".bk-kicker{position:relative;display:inline-block;background:" + CORAL + ";color:#ffffff;font-weight:800;font-size:11px;letter-spacing:1.6px;padding:4px 12px;border-radius:999px;box-shadow:0 2px 6px rgba(226,85,74,0.3)}",
  ".bk-title{position:relative;font-family:" + DISPLAY + ";font-weight:900;font-size:30px;line-height:1.1;margin-top:10px;color:" + TEAL_D + ";letter-spacing:0.2px;overflow-wrap:anywhere}",
  ".bk-sub{position:relative;font-size:13px;font-weight:700;margin-top:6px;color:#3b5452}",
  ".bk-nav{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 12px rgba(15,157,148,0.10)}",
  ".bk-navbtn{width:100%;display:flex;justify-content:space-between;gap:8px;align-items:center;cursor:pointer;border:none;background:transparent;padding:10px 14px;font-size:13.5px;font-weight:800;color:" + TEAL_D + ";text-align:left;font-family:inherit}",
  ".bk-navlist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;padding:0 10px 10px}",
  ".bk-navitem{display:flex;flex-direction:column;gap:1px;padding:7px 10px;border:1.5px solid #cfeeea;border-radius:12px;text-decoration:none;color:" + INK + ";font-size:12.5px;font-weight:800;background:#f6fdfc}",
  ".bk-navitem small{font-weight:600;font-size:11px;color:#5b7371}",
  ".bk-navitem.cur{background:" + TEAL + ";color:#ffffff;border-color:" + TEAL + "}",
  ".bk-navitem.cur small{color:#e6fffc}",
  ".bk-tools{display:flex;flex-direction:column;gap:8px;border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px;box-shadow:0 4px 12px rgba(15,157,148,0.10)}",
  ".bk-search{width:100%;box-sizing:border-box;border:2px solid " + TEAL + ";border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;color:" + INK + ";background:#f6fdfc;outline:none}",
  ".bk-filters{display:flex;gap:8px;flex-wrap:wrap}",
  ".bk-select{flex:1 1 140px;min-width:0;border:2px solid #ffd2ca;border-radius:12px;padding:8px 10px;font-size:13.5px;font-weight:700;font-family:inherit;color:" + INK + ";background:#fff8f6}",
  ".bk-reset{cursor:pointer;border:2px solid " + CORAL + ";border-radius:12px;padding:8px 12px;font-size:13px;font-weight:800;font-family:inherit;color:" + CORAL_D + ";background:#ffffff}",
  ".bk-count{font-size:12px;font-weight:700;color:#5b7371}",
  ".bk-shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:18px 10px;padding:16px 10px 14px;border:2px dotted " + TEAL + ";border-radius:18px;background:linear-gradient(180deg,#eaf8f6 0%,#ffffff 100%);align-items:start}",
  ".bk-tile{position:relative;display:flex;flex-direction:column;gap:3px;border:none;background:transparent;padding:0 0 8px;text-align:left;cursor:pointer;font-family:inherit;color:" + INK + ";min-width:0;border-bottom:7px solid #c9a27a;border-radius:0 0 3px 3px;box-shadow:0 6px 0 -3px rgba(120,80,40,0.18)}",
  ".bk-cover{position:relative;width:100%;aspect-ratio:2/3;border-radius:5px 11px 11px 5px;overflow:hidden;box-shadow:3px 4px 9px rgba(15,60,58,0.28),inset 0 0 0 1px rgba(255,255,255,0.18);display:flex;flex-direction:column;justify-content:center;padding:22px 8px 26px 16px;box-sizing:border-box}",
  ".bk-cover.big{padding:26px 10px 30px 18px}",
  ".bk-spine{position:absolute;left:0;top:0;bottom:0;width:9px;box-shadow:inset -2px 0 0 rgba(255,255,255,0.22),inset 2px 0 0 rgba(0,0,0,0.12)}",
  ".bk-shine{position:absolute;right:-30%;top:-20%;width:70%;height:60%;border-radius:50%;background:rgba(255,255,255,0.10);pointer-events:none}",
  ".bk-ct{position:relative;font-family:" + DISPLAY + ";font-weight:900;line-height:1.18;overflow-wrap:anywhere;display:-webkit-box;-webkit-line-clamp:6;-webkit-box-orient:vertical;overflow:hidden;text-shadow:0 1px 1px rgba(0,0,0,0.12)}",
  ".bk-ca{position:absolute;left:16px;right:8px;bottom:7px;font-size:10px;font-weight:700;opacity:0.92;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;border-top:1.5px solid;padding-top:3px}",
  ".bk-cg{position:absolute;right:6px;top:6px;font-size:9px;font-weight:800;border-radius:999px;padding:1px 6px;max-width:80%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-ti{font-size:12.5px;font-weight:800;line-height:1.25;margin-top:4px;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;overflow-wrap:anywhere}",
  ".bk-tz{font-size:11px;color:#5b7371;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}",
  ".bk-foot{display:flex;justify-content:space-between;gap:4px;flex-wrap:wrap;font-size:11px;font-weight:800;color:" + TEAL_D + "}",
  ".bk-like{color:" + CORAL_D + "}",
  ".bk-sentinel{text-align:center;font-size:12.5px;font-weight:800;color:#5b7371;padding:6px 0 2px;min-height:20px}",
  ".bk-none{border:2px dashed " + CORAL + ";border-radius:16px;padding:16px;text-align:center;font-size:13.5px;font-weight:700;background:#fff8f6}",
  ".bk-tile.on{border-bottom-color:" + CORAL + "}",
  ".bk-tile.on .bk-cover{box-shadow:0 0 0 3px " + CORAL + ",3px 4px 9px rgba(15,60,58,0.28)}",
  ".bk-detail{grid-column:1 / -1;position:relative;width:100%;background:" + PAPER + ";border-radius:20px;border:3px solid " + TEAL + ";padding:12px 14px 16px;box-sizing:border-box;display:flex;flex-direction:column;gap:12px;box-shadow:0 6px 18px rgba(15,157,148,0.18);margin:2px 0 6px;scroll-margin:12px}",
  ".bk-dhead{display:flex;justify-content:space-between;align-items:center;gap:8px}",
  ".bk-dlbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + TEAL_D + "}",
  ".bk-close2{align-self:center}",
  ".bk-morewrap{display:flex;justify-content:center;padding:2px 0}",
  ".bk-more{cursor:pointer;border:2px solid " + TEAL + ";border-radius:999px;padding:10px 22px;font-size:14px;font-weight:900;font-family:inherit;color:#ffffff;background:" + TEAL + ";box-shadow:0 3px 8px rgba(15,157,148,0.3)}",
  ".bk-close{align-self:flex-end;cursor:pointer;border:none;background:" + TEAL + ";color:#ffffff;border-radius:10px;padding:7px 12px;font-size:13px;font-weight:800;font-family:inherit}",
  ".bk-dtop{display:grid;grid-template-columns:120px 1fr;gap:14px;align-items:start}",
  ".bk-dcover{min-width:0}",
  ".bk-dinfo{min-width:0;display:flex;flex-direction:column;gap:3px}",
  ".bk-dti{font-family:" + DISPLAY + ";font-weight:900;font-size:19px;line-height:1.2;color:" + TEAL_D + ";overflow-wrap:anywhere}",
  ".bk-dtz{font-size:14px;font-weight:700;color:#3b5452;margin-bottom:4px;overflow-wrap:anywhere}",
  ".bk-dmeta{font-size:13px;line-height:1.4}",
  ".bk-lbl{font-size:11px;font-weight:900;letter-spacing:1.2px;text-transform:uppercase;color:" + CORAL_D + ";margin-bottom:3px}",
  ".bk-syn{border:2px solid " + CORAL + ";border-radius:16px;background:#fff8f6;padding:10px 12px;font-size:14px;line-height:1.5}",
  ".bk-synp{margin:0 0 6px;white-space:pre-line;overflow-wrap:anywhere}.bk-synp:last-child{margin-bottom:0}",
  ".bk-dtags{display:flex;flex-wrap:wrap;gap:6px;align-items:center}",
  ".bk-dtags .bk-lbl{width:100%}",
  ".bk-tag{font-size:12px;font-weight:800;border-radius:999px;padding:3px 10px;background:#d9f5f1;color:" + TEAL_D + ";border:1.5px solid rgba(15,157,148,0.25);text-decoration:none}",
  ".bk-tag.coral{background:#ffe6e1;color:#c2410c;border-color:#ffd2ca}",
  ".bk-open{display:block;text-align:center;padding:12px 14px;border-radius:14px;background:" + CORAL + ";color:#ffffff;font-size:15px;font-weight:900;text-decoration:none;box-shadow:0 3px 8px rgba(226,85,74,0.35)}",
  ".bk-stats{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}",
  ".bk-stat{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;box-shadow:0 4px 10px rgba(15,157,148,0.10);text-align:center;padding:9px 4px}",
  ".bk-stat b{display:block;font-family:" + DISPLAY + ";font-weight:900;font-size:22px;color:" + TEAL_D + "}",
  ".bk-stat small{font-size:11px;font-weight:700;color:#3b5452}",
  ".bk-range{text-align:center;font-size:13px;font-weight:800;color:#3b5452}",
  ".bk-sect{display:flex;align-items:center;gap:10px;margin:4px 0 0}",
  ".bk-sect span{font-family:" + DISPLAY + ";font-weight:900;font-size:17px;background:#ffffff;color:" + TEAL_D + ";border:2px solid " + TEAL + ";box-shadow:0 3px 8px rgba(15,157,148,0.16);padding:4px 16px;border-radius:999px}",
  ".bk-sect i{flex:1;height:0;border-top:3px dotted " + CORAL + "}",
  ".bk-toptags{display:flex;flex-wrap:wrap;gap:6px}",
  ".bk-toc{display:grid;grid-template-columns:1fr;gap:7px}",
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #bfe9e4;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(15,157,148,0.08);min-width:0}",
  ".bk-toc small{font-weight:600;color:#5b7371;font-size:11.5px;text-align:right;flex:0 0 auto;white-space:nowrap}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:normal;overflow-wrap:anywhere;max-width:100%;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
  ".bk-help{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;line-height:1.5}",
  ".bk-credit{border:2px solid #bfe9e4;border-radius:18px;background:#ffffff;padding:10px 12px;font-size:13px;font-weight:800;text-align:center}",
  ".bk-credit a{color:" + TEAL_D + "}",
  ".bk-note{font-weight:500;font-size:11.5px;color:#5b7371;margin-top:3px}",
  "@media (min-width: 600px){.bk-shelf{grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:22px 14px}.bk-detail{max-width:760px;justify-self:center}.bk-dtop{grid-template-columns:160px 1fr}}",
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-stats{grid-template-columns:repeat(4,1fr)}.bk-root{padding:16px}.bk-title{font-size:36px}}",
  "@media (max-width: 360px){.bk-shelf{grid-template-columns:repeat(2,1fr)}.bk-dtop{grid-template-columns:100px 1fr}}",
].join("");

export default function App() {
  return (
    <Page title={TITLE} summary={SUMMARY} width="wide">
      <style>{CSS}</style>
      <div className="bk-root">
        <header className="bk-banner">
          <span className="bk-kicker">KATALOG NOVEL GL · 52SHUKU</span>
          <div className="bk-title">{HEAD}</div>
          <div className="bk-sub">{SUB}</div>
        </header>
        {INFO ? null : <ShelfNav />}
        {INFO ? <Home /> : <Catalog />}
        <ShelfNav />
        <footer className="bk-credit">
          <div>Sumber: <a href={SITE} target="_blank" rel="noopener noreferrer">52shuku.net · kategori GL</a> ↗</div>
          <div className="bk-note">Katalog ini hanya memuat data singkat tiap novel (judul, penulis, tag, sinopsis satu kalimat, jumlah halaman). Untuk membaca, buka halaman novelnya di situs sumber.</div>
        </footer>
      </div>
    </Page>
  );
}
