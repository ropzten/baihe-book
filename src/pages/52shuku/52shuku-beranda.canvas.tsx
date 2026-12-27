import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Katalog 52shuku";
const SUMMARY = "Katalog 10.256 novel GL dari 52shuku, 22 Okt 2015 – 27 Des 2026, dibagi ke 23 rak tanggal dan 192 rak tag.";
const HEAD = "Rak Novel GL";
const SUB = "10.256 novel · 22 Okt 2015 – 27 Des 2026 · 23 rak tanggal · 192 rak tag";
const INFO: { total: number; range: string; shelves: number; tagShelves: number; counted: number; top: [string, number][] } | null = {"total":10256,"range":"22 Okt 2015 – 27 Des 2026","shelves":23,"tagShelves":192,"counted":10256,"top":[["Manis dan dimanja",2998],["Yuri modern",2142],["Cinta pada satu orang",1906],["Dunia hiburan",1108],["Masuk ke dunia novel",1068],["Dua tokoh sama-sama kuat",851],["Yuri zaman kuno",814],["Jodoh yang serasi",741],["Pasangan lebih muda",695],["Sistem",625],["Memuaskan",608],["Rujuk kembali",603],["Lintas dunia cepat",509],["ABO",461],["Kehidupan sekolah",427],["CEO keluarga kaya",363]]};
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":true},{"key":"r01","title":"Rak 01","sub":"#1–#476 · 31 Jul – 27 Des 2026","url":"/52shuku/52shuku-rak-01/","current":false},{"key":"r02","title":"Rak 02","sub":"#477–#921 · 14 Mar – 31 Jul 2026","url":"/52shuku/52shuku-rak-02/","current":false},{"key":"r03","title":"Rak 03","sub":"#922–#1366 · 5 Nov 2025 – 14 Mar 2026","url":"/52shuku/52shuku-rak-03/","current":false},{"key":"r04","title":"Rak 04","sub":"#1367–#1811 · 6 Agu – 2 Nov 2025","url":"/52shuku/52shuku-rak-04/","current":false},{"key":"r05","title":"Rak 05","sub":"#1812–#2256 · 9 Mei – 6 Agu 2025","url":"/52shuku/52shuku-rak-05/","current":false},{"key":"r06","title":"Rak 06","sub":"#2257–#2701 · 4 Jan – 9 Mei 2025","url":"/52shuku/52shuku-rak-06/","current":false},{"key":"r07","title":"Rak 07","sub":"#2702–#3146 · 21 Okt 2024 – 4 Jan 2025","url":"/52shuku/52shuku-rak-07/","current":false},{"key":"r08","title":"Rak 08","sub":"#3147–#3591 · 8 Mei – 21 Okt 2024","url":"/52shuku/52shuku-rak-08/","current":false},{"key":"r09","title":"Rak 09","sub":"#3592–#4036 · 18 Jan – 8 Mei 2024","url":"/52shuku/52shuku-rak-09/","current":false},{"key":"r10","title":"Rak 10","sub":"#4037–#4481 · 18 Agu 2023 – 17 Jan 2024","url":"/52shuku/52shuku-rak-10/","current":false},{"key":"r11","title":"Rak 11","sub":"#4482–#4926 · 13 Mei – 18 Agu 2023","url":"/52shuku/52shuku-rak-11/","current":false},{"key":"r12","title":"Rak 12","sub":"#4927–#5371 · 8 Okt 2022 – 12 Mei 2023","url":"/52shuku/52shuku-rak-12/","current":false},{"key":"r13","title":"Rak 13","sub":"#5372–#5816 · 21 Mar – 8 Okt 2022","url":"/52shuku/52shuku-rak-13/","current":false},{"key":"r14","title":"Rak 14","sub":"#5817–#6261 · 23 Okt 2021 – 21 Mar 2022","url":"/52shuku/52shuku-rak-14/","current":false},{"key":"r15","title":"Rak 15","sub":"#6262–#6706 · 6 Mei – 23 Okt 2021","url":"/52shuku/52shuku-rak-15/","current":false},{"key":"r16","title":"Rak 16","sub":"#6707–#7151 · 3 Nov 2020 – 6 Mei 2021","url":"/52shuku/52shuku-rak-16/","current":false},{"key":"r17","title":"Rak 17","sub":"#7152–#7596 · 11 Mei – 3 Nov 2020","url":"/52shuku/52shuku-rak-17/","current":false},{"key":"r18","title":"Rak 18","sub":"#7597–#8041 · 3 Sep 2019 – 11 Mei 2020","url":"/52shuku/52shuku-rak-18/","current":false},{"key":"r19","title":"Rak 19","sub":"#8042–#8486 · 14 Mar – 2 Sep 2019","url":"/52shuku/52shuku-rak-19/","current":false},{"key":"r20","title":"Rak 20","sub":"#8487–#8931 · 12 Okt 2018 – 14 Mar 2019","url":"/52shuku/52shuku-rak-20/","current":false},{"key":"r21","title":"Rak 21","sub":"#8932–#9376 · 3 Feb – 12 Okt 2018","url":"/52shuku/52shuku-rak-21/","current":false},{"key":"r22","title":"Rak 22","sub":"#9377–#9821 · 3 Agu 2017 – 2 Feb 2018","url":"/52shuku/52shuku-rak-22/","current":false},{"key":"r23","title":"Rak 23","sub":"#9822–#10256 · 22 Okt 2015 – 31 Jul 2017","url":"/52shuku/52shuku-rak-23/","current":false},{"key":"tags","title":"Rak tag","sub":"192 rak menurut tag","url":"/#rak-tag","current":false}];
const TAG_SHELVES: { id: number; name: string; count: number; url: string }[] = [{"id":122,"name":"Manis dan dimanja","count":2998,"url":"/52shuku/52shuku-tag-122/"},{"id":120,"name":"Yuri modern","count":2142,"url":"/52shuku/52shuku-tag-120/"},{"id":77,"name":"Cinta pada satu orang","count":1906,"url":"/52shuku/52shuku-tag-077/"},{"id":56,"name":"Dunia hiburan","count":1108,"url":"/52shuku/52shuku-tag-056/"},{"id":139,"name":"Masuk ke dunia novel","count":1068,"url":"/52shuku/52shuku-tag-139/"},{"id":70,"name":"Dua tokoh sama-sama kuat","count":851,"url":"/52shuku/52shuku-tag-070/"},{"id":37,"name":"Yuri zaman kuno","count":814,"url":"/52shuku/52shuku-tag-037/"},{"id":50,"name":"Jodoh yang serasi","count":741,"url":"/52shuku/52shuku-tag-050/"},{"id":64,"name":"Pasangan lebih muda","count":695,"url":"/52shuku/52shuku-tag-064/"},{"id":141,"name":"Sistem","count":625,"url":"/52shuku/52shuku-tag-141/"},{"id":117,"name":"Memuaskan","count":608,"url":"/52shuku/52shuku-tag-117/"},{"id":132,"name":"Rujuk kembali","count":603,"url":"/52shuku/52shuku-tag-132/"},{"id":76,"name":"Lintas dunia cepat","count":509,"url":"/52shuku/52shuku-tag-076/"},{"id":2,"name":"ABO","count":461,"url":"/52shuku/52shuku-tag-002/"},{"id":99,"name":"Kehidupan sekolah","count":427,"url":"/52shuku/52shuku-tag-099/"},{"id":165,"name":"CEO keluarga kaya","count":363,"url":"/52shuku/52shuku-tag-165/"},{"id":10,"name":"Tokoh utama uke","count":356,"url":"/52shuku/52shuku-tag-010/"},{"id":18,"name":"Saling seme","count":333,"url":"/52shuku/52shuku-tag-018/"},{"id":167,"name":"Ringan","count":319,"url":"/52shuku/52shuku-tag-167/"},{"id":82,"name":"Penyelamatan","count":313,"url":"/52shuku/52shuku-tag-082/"},{"id":11,"name":"Tokoh utama seme","count":306,"url":"/52shuku/52shuku-tag-011/"},{"id":19,"name":"Xianxia","count":294,"url":"/52shuku/52shuku-tag-019/"},{"id":74,"name":"Wanita dewasa anggun","count":248,"url":"/52shuku/52shuku-tag-074/"},{"id":101,"name":"Musuh yang jadi kekasih","count":242,"url":"/52shuku/52shuku-tag-101/"},{"id":170,"name":"Kehidupan kota","count":239,"url":"/52shuku/52shuku-tag-170/"},{"id":55,"name":"Tokoh pendukung wanita","count":236,"url":"/52shuku/52shuku-tag-055/"},{"id":54,"name":"Wanita menyamar jadi pria","count":215,"url":"/52shuku/52shuku-tag-054/"},{"id":135,"name":"Bertani dan membangun hidup","count":200,"url":"/52shuku/52shuku-tag-135/"},{"id":91,"name":"Cinta diam-diam","count":200,"url":"/52shuku/52shuku-tag-091/"},{"id":168,"name":"Menyesal setelah ditinggal","count":200,"url":"/52shuku/52shuku-tag-168/"},{"id":138,"name":"Ruang dimensi pribadi","count":195,"url":"/52shuku/52shuku-tag-138/"},{"id":123,"name":"Melahirkan anak","count":180,"url":"/52shuku/52shuku-tag-123/"},{"id":115,"name":"Tokoh tumbal","count":168,"url":"/52shuku/52shuku-tag-115/"},{"id":150,"name":"Cantik, kuat, tragis","count":159,"url":"/52shuku/52shuku-tag-150/"},{"id":35,"name":"Dua sudut pandang","count":158,"url":"/52shuku/52shuku-tag-035/"},{"id":179,"name":"Teman masa kecil","count":155,"url":"/52shuku/52shuku-tag-179/"},{"id":158,"name":"Cinta penuh derita","count":146,"url":"/52shuku/52shuku-tag-158/"},{"id":22,"name":"Nikah dulu, cinta kemudian","count":143,"url":"/52shuku/52shuku-tag-022/"},{"id":174,"name":"Penggoda","count":130,"url":"/52shuku/52shuku-tag-174/"},{"id":6,"name":"Disukai semua orang","count":127,"url":"/52shuku/52shuku-tag-006/"},{"id":96,"name":"Kiamat","count":119,"url":"/52shuku/52shuku-tag-096/"},{"id":3,"name":"Fanfiksi Harry Potter","count":108,"url":"/52shuku/52shuku-tag-003/"},{"id":184,"name":"Bunga di puncak (sosok dingin)","count":106,"url":"/52shuku/52shuku-tag-184/"},{"id":131,"name":"Cinta dan benci","count":98,"url":"/52shuku/52shuku-tag-131/"},{"id":178,"name":"CEO dominan","count":94,"url":"/52shuku/52shuku-tag-178/"},{"id":151,"name":"Kuliner","count":92,"url":"/52shuku/52shuku-tag-151/"},{"id":159,"name":"Penuh derita","count":92,"url":"/52shuku/52shuku-tag-159/"},{"id":53,"name":"Tokoh wanita kuat","count":90,"url":"/52shuku/52shuku-tag-053/"},{"id":169,"name":"Bangkit dari keterpurukan","count":87,"url":"/52shuku/52shuku-tag-169/"},{"id":75,"name":"Setia seperti anjing","count":87,"url":"/52shuku/52shuku-tag-075/"},{"id":42,"name":"Pemalas","count":85,"url":"/52shuku/52shuku-tag-042/"},{"id":89,"name":"Antariksa","count":81,"url":"/52shuku/52shuku-tag-089/"},{"id":47,"name":"Balas dendam","count":68,"url":"/52shuku/52shuku-tag-047/"},{"id":51,"name":"Kehilangan ingatan","count":65,"url":"/52shuku/52shuku-tag-051/"},{"id":127,"name":"Cinta pertama yang tak terlupakan","count":59,"url":"/52shuku/52shuku-tag-127/"},{"id":130,"name":"Siaran langsung","count":59,"url":"/52shuku/52shuku-tag-130/"},{"id":156,"name":"Hewan peliharaan lucu","count":58,"url":"/52shuku/52shuku-tag-156/"},{"id":39,"name":"Dari zaman kuno ke masa kini","count":56,"url":"/52shuku/52shuku-tag-039/"},{"id":87,"name":"Dunia tanpa batas","count":55,"url":"/52shuku/52shuku-tag-087/"},{"id":105,"name":"Kocak","count":55,"url":"/52shuku/52shuku-tag-105/"},{"id":9,"name":"Zombie","count":54,"url":"/52shuku/52shuku-tag-009/"},{"id":92,"name":"Pengganti","count":51,"url":"/52shuku/52shuku-tag-092/"},{"id":152,"name":"Banyak tokoh","count":47,"url":"/52shuku/52shuku-tag-152/"},{"id":154,"name":"Dunia kerja","count":47,"url":"/52shuku/52shuku-tag-154/"},{"id":102,"name":"Lidah tajam","count":47,"url":"/52shuku/52shuku-tag-102/"},{"id":65,"name":"Cerita era lampau","count":42,"url":"/52shuku/52shuku-tag-065/"},{"id":49,"name":"Anak kesayangan langit","count":39,"url":"/52shuku/52shuku-tag-049/"},{"id":162,"name":"Fantasi Barat","count":39,"url":"/52shuku/52shuku-tag-162/"},{"id":155,"name":"Licik di balik senyum","count":36,"url":"/52shuku/52shuku-tag-155/"},{"id":126,"name":"Yandere","count":36,"url":"/52shuku/52shuku-tag-126/"},{"id":63,"name":"Guru dan murid","count":35,"url":"/52shuku/52shuku-tag-063/"},{"id":68,"name":"Dunia lain","count":34,"url":"/52shuku/52shuku-tag-068/"},{"id":103,"name":"Era Republik Tiongkok","count":34,"url":"/52shuku/52shuku-tag-103/"},{"id":21,"name":"Kultivasi","count":33,"url":"/52shuku/52shuku-tag-021/"},{"id":97,"name":"Intrik kekuasaan","count":29,"url":"/52shuku/52shuku-tag-097/"},{"id":12,"name":"Reuni setelah lama berpisah","count":26,"url":"/52shuku/52shuku-tag-012/"},{"id":66,"name":"Dunia pascakiamat tandus","count":25,"url":"/52shuku/52shuku-tag-066/"},{"id":36,"name":"Keduanya terlahir kembali","count":24,"url":"/52shuku/52shuku-tag-036/"},{"id":33,"name":"Cerita episodik","count":23,"url":"/52shuku/52shuku-tag-033/"},{"id":60,"name":"Intrik istana","count":22,"url":"/52shuku/52shuku-tag-060/"},{"id":113,"name":"Fanfiksi Naruto","count":19,"url":"/52shuku/52shuku-tag-113/"},{"id":149,"name":"Fanfiksi Prince of Tennis","count":19,"url":"/52shuku/52shuku-tag-149/"},{"id":164,"name":"Membaca pikiran","count":18,"url":"/52shuku/52shuku-tag-164/"},{"id":144,"name":"Mengelola usaha","count":18,"url":"/52shuku/52shuku-tag-144/"},{"id":180,"name":"Dunia hiburan Korea","count":17,"url":"/52shuku/52shuku-tag-180/"},{"id":124,"name":"Esports","count":17,"url":"/52shuku/52shuku-tag-124/"},{"id":8,"name":"Fantasi oriental","count":16,"url":"/52shuku/52shuku-tag-008/"},{"id":30,"name":"Investigasi kriminal","count":16,"url":"/52shuku/52shuku-tag-030/"},{"id":5,"name":"Dibenci semua orang","count":15,"url":"/52shuku/52shuku-tag-005/"},{"id":183,"name":"Identitas rahasia","count":15,"url":"/52shuku/52shuku-tag-183/"},{"id":44,"name":"Kesayangan semua orang","count":14,"url":"/52shuku/52shuku-tag-044/"},{"id":143,"name":"Fanfiksi Impian Paviliun Merah","count":13,"url":"/52shuku/52shuku-tag-143/"},{"id":191,"name":"Tokoh serba hebat","count":13,"url":"/52shuku/52shuku-tag-191/"},{"id":111,"name":"Hangat","count":12,"url":"/52shuku/52shuku-tag-111/"},{"id":43,"name":"Sentinel dan Guide","count":12,"url":"/52shuku/52shuku-tag-043/"},{"id":98,"name":"Fanfiksi Detektif Conan","count":11,"url":"/52shuku/52shuku-tag-098/"},{"id":147,"name":"Lintas anime","count":11,"url":"/52shuku/52shuku-tag-147/"},{"id":46,"name":"Membangun infrastruktur","count":11,"url":"/52shuku/52shuku-tag-046/"},{"id":114,"name":"Tukar jiwa","count":11,"url":"/52shuku/52shuku-tag-114/"},{"id":119,"name":"Metafisika","count":10,"url":"/52shuku/52shuku-tag-119/"},{"id":106,"name":"Zaman purba mitologis","count":10,"url":"/52shuku/52shuku-tag-106/"},{"id":59,"name":"Intrik rumah tangga bangsawan","count":9,"url":"/52shuku/52shuku-tag-059/"},{"id":148,"name":"Lintas film Barat","count":9,"url":"/52shuku/52shuku-tag-148/"},{"id":58,"name":"Juara kelas","count":8,"url":"/52shuku/52shuku-tag-058/"},{"id":69,"name":"Merebut paksa","count":8,"url":"/52shuku/52shuku-tag-069/"},{"id":136,"name":"Ujian kekaisaran","count":8,"url":"/52shuku/52shuku-tag-136/"},{"id":160,"name":"Bangsa serangga","count":7,"url":"/52shuku/52shuku-tag-160/"},{"id":81,"name":"Detektif","count":7,"url":"/52shuku/52shuku-tag-081/"},{"id":52,"name":"Dunia perempuan berkuasa","count":7,"url":"/52shuku/52shuku-tag-052/"},{"id":72,"name":"Murid","count":7,"url":"/52shuku/52shuku-tag-072/"},{"id":153,"name":"Gim daring","count":6,"url":"/52shuku/52shuku-tag-153/"},{"id":177,"name":"Hugo orang Paris","count":6,"url":"/52shuku/52shuku-tag-177/"},{"id":121,"name":"Romansa modern","count":6,"url":"/52shuku/52shuku-tag-121/"},{"id":71,"name":"Aktor terbaik","count":5,"url":"/52shuku/52shuku-tag-071/"},{"id":190,"name":"Naga","count":5,"url":"/52shuku/52shuku-tag-190/"},{"id":112,"name":"Nuansa Hong Kong","count":5,"url":"/52shuku/52shuku-tag-112/"},{"id":86,"name":"Tanpa pasangan","count":5,"url":"/52shuku/52shuku-tag-086/"},{"id":79,"name":"Berganti peran seme","count":4,"url":"/52shuku/52shuku-tag-079/"},{"id":34,"name":"Fanfiksi sejarah","count":4,"url":"/52shuku/52shuku-tag-034/"},{"id":62,"name":"Manga shonen","count":4,"url":"/52shuku/52shuku-tag-062/"},{"id":142,"name":"Alur sistem","count":3,"url":"/52shuku/52shuku-tag-142/"},{"id":67,"name":"Benua dunia lain","count":3,"url":"/52shuku/52shuku-tag-067/"},{"id":27,"name":"Enam kelopak ringan","count":3,"url":"/52shuku/52shuku-tag-027/"},{"id":15,"name":"Era 90-an","count":3,"url":"/52shuku/52shuku-tag-015/"},{"id":0,"name":"Fanfiksi BL","count":3,"url":"/52shuku/52shuku-tag-000/"},{"id":41,"name":"Fanfiksi Jujutsu Kaisen","count":3,"url":"/52shuku/52shuku-tag-041/"},{"id":137,"name":"Fiksi ilmiah","count":3,"url":"/52shuku/52shuku-tag-137/"},{"id":145,"name":"Lintas drama","count":3,"url":"/52shuku/52shuku-tag-145/"},{"id":146,"name":"Lintas dunia silat","count":3,"url":"/52shuku/52shuku-tag-146/"},{"id":173,"name":"Liyu nomor satu","count":3,"url":"/52shuku/52shuku-tag-173/"},{"id":29,"name":"Membesarkan anak","count":3,"url":"/52shuku/52shuku-tag-029/"},{"id":45,"name":"Menimbun persediaan","count":3,"url":"/52shuku/52shuku-tag-045/"},{"id":14,"name":"Paman kaisar kesembilan","count":3,"url":"/52shuku/52shuku-tag-014/"},{"id":38,"name":"Romansa zaman kuno","count":3,"url":"/52shuku/52shuku-tag-038/"},{"id":88,"name":"Shi Wuyi","count":3,"url":"/52shuku/52shuku-tag-088/"},{"id":100,"name":"Simulator","count":3,"url":"/52shuku/52shuku-tag-100/"},{"id":1,"name":"Somna","count":3,"url":"/52shuku/52shuku-tag-001/"},{"id":172,"name":"Zuifenglin","count":3,"url":"/52shuku/52shuku-tag-172/"},{"id":93,"name":"Bulan jatuh musim panas","count":2,"url":"/52shuku/52shuku-tag-093/"},{"id":24,"name":"Era 80-an","count":2,"url":"/52shuku/52shuku-tag-024/"},{"id":176,"name":"Fanfiksi Onmyoji","count":2,"url":"/52shuku/52shuku-tag-176/"},{"id":181,"name":"Feifei","count":2,"url":"/52shuku/52shuku-tag-181/"},{"id":188,"name":"Jing Ji","count":2,"url":"/52shuku/52shuku-tag-188/"},{"id":40,"name":"Negeri ternama","count":2,"url":"/52shuku/52shuku-tag-040/"},{"id":140,"name":"Pria kasar","count":2,"url":"/52shuku/52shuku-tag-140/"},{"id":90,"name":"Semalam belum pulang","count":2,"url":"/52shuku/52shuku-tag-090/"},{"id":57,"name":"Setelah menikah","count":2,"url":"/52shuku/52shuku-tag-057/"},{"id":189,"name":"Shuhe Gaoge","count":2,"url":"/52shuku/52shuku-tag-189/"},{"id":116,"name":"Xi Feiyun","count":2,"url":"/52shuku/52shuku-tag-116/"},{"id":171,"name":"Zuiyu Xinglan","count":2,"url":"/52shuku/52shuku-tag-171/"},{"id":94,"name":"Ada hujan deras","count":1,"url":"/52shuku/52shuku-tag-094/"},{"id":17,"name":"Beli saham (dukung pasangan)","count":1,"url":"/52shuku/52shuku-tag-017/"},{"id":163,"name":"Benci musim panas","count":1,"url":"/52shuku/52shuku-tag-163/"},{"id":182,"name":"Bing Gege","count":1,"url":"/52shuku/52shuku-tag-182/"},{"id":161,"name":"Brokoli tumis telur","count":1,"url":"/52shuku/52shuku-tag-161/"},{"id":187,"name":"Buah segar kecil","count":1,"url":"/52shuku/52shuku-tag-187/"},{"id":48,"name":"Burung malam","count":1,"url":"/52shuku/52shuku-tag-048/"},{"id":104,"name":"Chi Xin","count":1,"url":"/52shuku/52shuku-tag-104/"},{"id":23,"name":"Cthulhu","count":1,"url":"/52shuku/52shuku-tag-023/"},{"id":28,"name":"Era 60-an","count":1,"url":"/52shuku/52shuku-tag-028/"},{"id":4,"name":"Era 70-an","count":1,"url":"/52shuku/52shuku-tag-004/"},{"id":84,"name":"Fanfiksi Bungou Stray Dogs","count":1,"url":"/52shuku/52shuku-tag-084/"},{"id":129,"name":"Fanfiksi Catatan Pencuri Makam","count":1,"url":"/52shuku/52shuku-tag-129/"},{"id":186,"name":"Fanfiksi Demon Slayer","count":1,"url":"/52shuku/52shuku-tag-186/"},{"id":31,"name":"Fanfiksi Jian Wang 3","count":1,"url":"/52shuku/52shuku-tag-031/"},{"id":78,"name":"Ge Yunqi","count":1,"url":"/52shuku/52shuku-tag-078/"},{"id":80,"name":"Haikyuu","count":1,"url":"/52shuku/52shuku-tag-080/"},{"id":95,"name":"Kayu mengikuti angin","count":1,"url":"/52shuku/52shuku-tag-095/"},{"id":175,"name":"Kuo Le tanpa es","count":1,"url":"/52shuku/52shuku-tag-175/"},{"id":157,"name":"Lan Miaomiao","count":1,"url":"/52shuku/52shuku-tag-157/"},{"id":83,"name":"Lian Zhou","count":1,"url":"/52shuku/52shuku-tag-083/"},{"id":20,"name":"Lintas dimensi","count":1,"url":"/52shuku/52shuku-tag-020/"},{"id":7,"name":"Maret musim semi abadi","count":1,"url":"/52shuku/52shuku-tag-007/"},{"id":110,"name":"Masuk ke Dinasti Qing","count":1,"url":"/52shuku/52shuku-tag-110/"},{"id":73,"name":"Menjinakkan binatang","count":1,"url":"/52shuku/52shuku-tag-073/"},{"id":85,"name":"Muncikari yang anggun","count":1,"url":"/52shuku/52shuku-tag-085/"},{"id":166,"name":"Novel ringan","count":1,"url":"/52shuku/52shuku-tag-166/"},{"id":107,"name":"One Piece","count":1,"url":"/52shuku/52shuku-tag-107/"},{"id":134,"name":"Orang superkaya","count":1,"url":"/52shuku/52shuku-tag-134/"},{"id":118,"name":"Pasukan khusus","count":1,"url":"/52shuku/52shuku-tag-118/"},{"id":185,"name":"Pejabat tinggi","count":1,"url":"/52shuku/52shuku-tag-185/"},{"id":128,"name":"Pemburu makam","count":1,"url":"/52shuku/52shuku-tag-128/"},{"id":61,"name":"Penggemar pembenci kecil","count":1,"url":"/52shuku/52shuku-tag-061/"},{"id":26,"name":"Perjalanan darat","count":1,"url":"/52shuku/52shuku-tag-026/"},{"id":133,"name":"Qi Jiu","count":1,"url":"/52shuku/52shuku-tag-133/"},{"id":32,"name":"Qian Zuo","count":1,"url":"/52shuku/52shuku-tag-032/"},{"id":109,"name":"Qing Lian","count":1,"url":"/52shuku/52shuku-tag-109/"},{"id":125,"name":"Raja cerita sampingan","count":1,"url":"/52shuku/52shuku-tag-125/"},{"id":13,"name":"Sembilan sembilan harmoni","count":1,"url":"/52shuku/52shuku-tag-013/"},{"id":16,"name":"Terhitung bebas","count":1,"url":"/52shuku/52shuku-tag-016/"},{"id":108,"name":"Tu Erting","count":1,"url":"/52shuku/52shuku-tag-108/"},{"id":25,"name":"Tuan muda Xingchuan","count":1,"url":"/52shuku/52shuku-tag-025/"}];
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
        {TAG_SHELVES.map((shelf, i) => (
          <a key={shelf.id} href={withBase(shelf.url)}>
            <span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{shelf.name}</span>
            <small>{fmtNum(shelf.count)} novel</small>
          </a>
        ))}
      </div>
      <div className="bk-sect"><span>Rak katalog</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={withBase(x.url)}><span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-sect"><span>Cari novel</span><i /></div>
      <div className="bk-toc">
        <a href={withBase("/52shuku/52shuku-cari-novel-mirip/")}><span className="bk-tocn" style={{ background: CORAL }}>Cari Novel Mirip</span><small>Tempel link atau ketik judul · 52shuku GL</small></a>
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka rak tanggal atau rak tag, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat sinopsis, tag, dan tombol <i>Buka di 52shuku ↗</i>. Kotak pencarian dan filter tag berlaku untuk rak yang sedang dibuka.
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
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #bfe9e4;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(15,157,148,0.08)}",
  ".bk-toc small{font-weight:600;color:#5b7371;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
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
