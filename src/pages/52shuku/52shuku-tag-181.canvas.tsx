import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Ujian kekaisaran";
const SUMMARY = "Rak tag Ujian kekaisaran katalog novel GL 52shuku: 8 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Ujian kekaisaran";
const SUB = "8 novel · tag Ujian kekaisaran · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "fav", "title": "Rak Penulis Favorit", "sub": "625 novel · JJWXC dan Fanqie", "url": "/52shuku/52shuku-rak-penulis-favorit/", "current": false}, {"key": "liked", "title": "Rak Penulis Paling Disukai", "sub": "180 novel · JJWXC", "url": "/52shuku/52shuku-rak-penulis-paling-disukai/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Masuk ke dunia novel", "sub": "450 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Melintasi waktu · Zaman kuno", "sub": "422 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Melintasi waktu · Yuri modern", "sub": "388 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "381 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Lintas dunia cepat", "sub": "296 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kisah gaib", "sub": "287 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "267 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Melintasi waktu · Masuk ke dunia novel", "sub": "255 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Sistem · Lintas dunia cepat", "sub": "234 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Variety show", "sub": "209 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Yuri modern · Masuk ke dunia novel", "sub": "202 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Terlahir kembali · Zaman kuno", "sub": "175 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Melintasi waktu · Sistem", "sub": "170 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Melintasi waktu", "sub": "152 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Terlahir kembali · Dunia hiburan", "sub": "131 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Terlahir kembali · Yuri modern", "sub": "131 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "Misteri", "sub": "117 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Masuk ke dunia novel · Sistem", "sub": "105 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Siaran langsung", "sub": "105 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Dunia kerja", "sub": "95 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Bertani dan membangun hidup", "sub": "98 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "93 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Kekasih yang setia", "sub": "87 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Identitas rahasia", "sub": "85 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Pewaris sejati dan palsu", "sub": "85 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Hubungan kontrak", "sub": "82 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Terlahir kembali", "sub": "81 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Terlahir kembali · Manis dan dimanja", "sub": "66 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Terlahir kembali · Masuk ke dunia novel", "sub": "66 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "58 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Kuliner", "sub": "60 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Ajang pencarian bakat", "sub": "63 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Permainan tanpa batas", "sub": "57 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Dunia persilatan", "sub": "54 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Gim daring", "sub": "45 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Nikah rahasia", "sub": "44 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Dari zaman kuno ke masa kini", "sub": "42 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Keduanya terlahir kembali", "sub": "41 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Putri duyung", "sub": "39 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Intrik istana", "sub": "36 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Melintasi waktu · Kiamat dan antariksa", "sub": "36 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Nikah kilat", "sub": "36 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Vampir", "sub": "35 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Kencan daring", "sub": "34 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Terlahir kembali · Kiamat dan antariksa", "sub": "31 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Melintasi waktu · ABO", "sub": "27 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Robot tempur", "sub": "27 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Siluman rubah", "sub": "27 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Kepribadian ganda", "sub": "25 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Melintasi waktu · Wanita menyamar jadi pria", "sub": "23 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Guru", "sub": "22 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}, {"key": "t143", "title": "Dokter", "sub": "21 novel", "url": "/52shuku/52shuku-tag-143/", "current": false}, {"key": "t144", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-144/", "current": false}, {"key": "t145", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-145/", "current": false}, {"key": "t146", "title": "Berganti jenis kelamin", "sub": "20 novel", "url": "/52shuku/52shuku-tag-146/", "current": false}, {"key": "t147", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-147/", "current": false}, {"key": "t148", "title": "Melintasi waktu · Melahirkan anak", "sub": "20 novel", "url": "/52shuku/52shuku-tag-148/", "current": false}, {"key": "t149", "title": "Esports", "sub": "19 novel", "url": "/52shuku/52shuku-tag-149/", "current": false}, {"key": "t150", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-150/", "current": false}, {"key": "t151", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-151/", "current": false}, {"key": "t152", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-152/", "current": false}, {"key": "t153", "title": "Tukar jiwa", "sub": "19 novel", "url": "/52shuku/52shuku-tag-153/", "current": false}, {"key": "t154", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-154/", "current": false}, {"key": "t155", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-155/", "current": false}, {"key": "t156", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-156/", "current": false}, {"key": "t157", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-157/", "current": false}, {"key": "t158", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-158/", "current": false}, {"key": "t159", "title": "Dunia perempuan berkuasa", "sub": "16 novel", "url": "/52shuku/52shuku-tag-159/", "current": false}, {"key": "t160", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-160/", "current": false}, {"key": "t161", "title": "Terlahir kembali · Sistem", "sub": "15 novel", "url": "/52shuku/52shuku-tag-161/", "current": false}, {"key": "t162", "title": "Idola", "sub": "14 novel", "url": "/52shuku/52shuku-tag-162/", "current": false}, {"key": "t163", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-163/", "current": false}, {"key": "t164", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "14 novel", "url": "/52shuku/52shuku-tag-164/", "current": false}, {"key": "t165", "title": "Cthulhu", "sub": "13 novel", "url": "/52shuku/52shuku-tag-165/", "current": false}, {"key": "t166", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-166/", "current": false}, {"key": "t167", "title": "Olahraga", "sub": "13 novel", "url": "/52shuku/52shuku-tag-167/", "current": false}, {"key": "t168", "title": "Seleb internet", "sub": "13 novel", "url": "/52shuku/52shuku-tag-168/", "current": false}, {"key": "t169", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-169/", "current": false}, {"key": "t170", "title": "Terlahir kembali · Bertani dan membangun hidup", "sub": "12 novel", "url": "/52shuku/52shuku-tag-170/", "current": false}, {"key": "t171", "title": "Terlahir kembali · Wanita menyamar jadi pria", "sub": "12 novel", "url": "/52shuku/52shuku-tag-171/", "current": false}, {"key": "t172", "title": "Dunia mode", "sub": "11 novel", "url": "/52shuku/52shuku-tag-172/", "current": false}, {"key": "t173", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-173/", "current": false}, {"key": "t174", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-174/", "current": false}, {"key": "t175", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-175/", "current": false}, {"key": "t176", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-176/", "current": false}, {"key": "t177", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-177/", "current": false}, {"key": "t178", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-178/", "current": false}, {"key": "t179", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-179/", "current": false}, {"key": "t180", "title": "Terlahir kembali · Balas dendam", "sub": "8 novel", "url": "/52shuku/52shuku-tag-180/", "current": false}, {"key": "t181", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-181/", "current": true}, {"key": "t182", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-182/", "current": false}, {"key": "t183", "title": "Pengacara", "sub": "7 novel", "url": "/52shuku/52shuku-tag-183/", "current": false}, {"key": "t184", "title": "Putri mahkota dan istana", "sub": "295 novel", "url": "/52shuku/52shuku-tag-184/", "current": false}, {"key": "t185", "title": "Panglima dan masa perang", "sub": "46 novel", "url": "/52shuku/52shuku-tag-185/", "current": false}, {"key": "t186", "title": "Perjodohan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-186/", "current": false}, {"key": "t187", "title": "Pura-pura pacaran", "sub": "9 novel", "url": "/52shuku/52shuku-tag-187/", "current": false}, {"key": "t188", "title": "Mengasuh anak", "sub": "7 novel", "url": "/52shuku/52shuku-tag-188/", "current": false}, {"key": "t189", "title": "Iblis dan aliran lurus", "sub": "38 novel", "url": "/52shuku/52shuku-tag-189/", "current": false}, {"key": "t190", "title": "Kakak dan adik tingkat", "sub": "38 novel", "url": "/52shuku/52shuku-tag-190/", "current": false}, {"key": "t191", "title": "Surat dan buku harian", "sub": "15 novel", "url": "/52shuku/52shuku-tag-191/", "current": false}, {"key": "t192", "title": "Naga dan phoenix", "sub": "29 novel", "url": "/52shuku/52shuku-tag-192/", "current": false}, {"key": "t193", "title": "Peri, elf, dan penyihir", "sub": "14 novel", "url": "/52shuku/52shuku-tag-193/", "current": false}, {"key": "t194", "title": "Dunia mimpi", "sub": "8 novel", "url": "/52shuku/52shuku-tag-194/", "current": false}, {"key": "t195", "title": "Pembunuh bayaran", "sub": "7 novel", "url": "/52shuku/52shuku-tag-195/", "current": false}, {"key": "t196", "title": "Survival hutan belantara", "sub": "7 novel", "url": "/52shuku/52shuku-tag-196/", "current": false}, {"key": "t197", "title": "Taois dan pemburu roh", "sub": "16 novel", "url": "/52shuku/52shuku-tag-197/", "current": false}, {"key": "t198", "title": "Menulis dan dunia sastra", "sub": "20 novel", "url": "/52shuku/52shuku-tag-198/", "current": false}, {"key": "t199", "title": "Siluman ular", "sub": "25 novel", "url": "/52shuku/52shuku-tag-199/", "current": false}, {"key": "t200", "title": "Dunia bawah", "sub": "10 novel", "url": "/52shuku/52shuku-tag-200/", "current": false}, {"key": "t201", "title": "Dewa langit", "sub": "8 novel", "url": "/52shuku/52shuku-tag-201/", "current": false}, {"key": "t202", "title": "Sakit-sakitan", "sub": "45 novel", "url": "/52shuku/52shuku-tag-202/", "current": false}, {"key": "t203", "title": "Masuk game dan NPC", "sub": "13 novel", "url": "/52shuku/52shuku-tag-203/", "current": false}, {"key": "t204", "title": "Manusia dan hantu", "sub": "15 novel", "url": "/52shuku/52shuku-tag-204/", "current": false}, {"key": "t205", "title": "Menyelamatkan tokoh antagonis", "sub": "9 novel", "url": "/52shuku/52shuku-tag-205/", "current": false}, {"key": "t206", "title": "Pengawal", "sub": "9 novel", "url": "/52shuku/52shuku-tag-206/", "current": false}, {"key": "t207", "title": "Dua kerajaan bermusuhan", "sub": "14 novel", "url": "/52shuku/52shuku-tag-207/", "current": false}, {"key": "t208", "title": "Kafe, toko buku, kedai teh, dan toko kue", "sub": "16 novel", "url": "/52shuku/52shuku-tag-208/", "current": false}];
const TAGS: string[] = ["Masuk ke dunia novel", "Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Melintasi waktu · Zaman kuno", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Sistem", "Melintasi waktu · Yuri modern", "Manis dan dimanja · Masuk ke dunia novel", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Kisah gaib", "Manis dan dimanja · Lintas dunia cepat", "Melintasi waktu · Masuk ke dunia novel", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Tokoh pendukung wanita", "Sistem · Lintas dunia cepat", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Variety show", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Yuri modern · Masuk ke dunia novel", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Terlahir kembali · Zaman kuno", "Melintasi waktu · Sistem", "Tokoh tumbal", "Teman masa kecil", "Melintasi waktu", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Terlahir kembali · Dunia hiburan", "Terlahir kembali · Yuri modern", "Penggoda", "Disukai semua orang", "Kiamat", "Misteri", "Fanfiksi Harry Potter", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Masuk ke dunia novel · Sistem", "Siaran langsung", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Dunia hiburan · Rujuk kembali", "Dunia kerja", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "Bertani dan membangun hidup", "CEO dominan", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Kekasih yang setia", "Identitas rahasia", "Pemalas", "Pewaris sejati dan palsu", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Hubungan kontrak", "Antariksa", "Terlahir kembali", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Terlahir kembali · Manis dan dimanja", "Terlahir kembali · Masuk ke dunia novel", "Kehilangan ingatan", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Cinta pada satu orang · Masuk ke dunia novel", "Kuliner", "Ajang pencarian bakat", "Permainan tanpa batas", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Yuri modern · Rujuk kembali", "Dunia persilatan", "Zombie", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Gim daring", "Yuri modern · Tokoh utama uke", "Nikah rahasia", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Dari zaman kuno ke masa kini", "Fantasi Barat", "Keduanya terlahir kembali", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Putri duyung", "Guru dan murid", "Intrik istana", "Licik di balik senyum", "Melintasi waktu · Kiamat dan antariksa", "Nikah kilat", "Yandere", "Vampir", "Era Republik Tiongkok", "Kencan daring", "Kultivasi", "Terlahir kembali · Kiamat dan antariksa", "Intrik kekuasaan", "Yuri modern · Sistem", "Melintasi waktu · ABO", "Robot tempur", "Siluman rubah", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Kepribadian ganda", "Manis dan dimanja · Sistem", "Melintasi waktu · Wanita menyamar jadi pria", "Metafisika", "Guru", "Manis dan dimanja · CEO keluarga kaya", "Dokter", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Berganti jenis kelamin", "Lintas anime", "Melintasi waktu · Melahirkan anak", "Esports", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Tukar jiwa", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Dunia perempuan berkuasa", "Dibenci semua orang", "Terlahir kembali · Sistem", "Idola", "Kesayangan semua orang", "Manis dan dimanja · Bertani dan membangun hidup", "Cthulhu", "Fanfiksi Impian Paviliun Merah", "Olahraga", "Seleb internet", "Sentinel dan Guide", "Terlahir kembali · Bertani dan membangun hidup", "Terlahir kembali · Wanita menyamar jadi pria", "Dunia mode", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Terlahir kembali · Balas dendam", "Ujian kekaisaran", "Bangsa serangga", "Pengacara", "Putri mahkota dan istana", "Panglima dan masa perang", "Perjodohan", "Pura-pura pacaran", "Mengasuh anak", "Iblis dan aliran lurus", "Kakak dan adik tingkat", "Surat dan buku harian", "Naga dan phoenix", "Peri, elf, dan penyihir", "Dunia mimpi", "Pembunuh bayaran", "Survival hutan belantara", "Taois dan pemburu roh", "Menulis dan dunia sastra", "Siluman ular", "Dunia bawah", "Dewa langit", "Sakit-sakitan", "Masuk game dan NPC", "Manusia dan hantu", "Menyelamatkan tokoh antagonis", "Pengawal", "Dua kerajaan bermusuhan", "Kafe, toko buku, kedai teh, dan toko kue"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Sarjana perempuan, mendominasi ujian kekaisaran", "Seorang sarjana perempuan, sosok dominan dalam ujian kekaisaran", "A Xiao", 1, "181.48", "251013", 2957, 273, "Pendahuluan Buku:\n\nKaisar memberikan keringanan kepada wanita, memungkinkan mereka memasuki jabatan resmi\n\nCendekiawan wanita yang baru saja menerobos ruang ujian itu berjongkok di depan pintu keluarga Lu, memeluk buntelannya yang compang-camping.\n\n\"Minta menikah ke dalam keluarga!\" Sarjana muda itu meraih sudut rok tunangannya, tatapannya membara dengan intensitas. \"Aku yang terbaik di semua mata pelajaran, kemenangan dijamin!\" ”\n\nDesain Karakter:\n\nScroll King nerdy kecil x kekuatan + kecerdasan ganda maksimum, gadis muda\n\nNovel ujian kekaisaran yang memuaskan tentang hidup dari nasi lunak dan saling memaksa untuk saling memanjakan | Kehidupan sehari-hari saling memanjakan istri ke istri\n\nMomen Ikonik:\n\nGadis muda itu meletakkan tangan di pinggang, menghalangi kutu buku di pintu. \"Aku ingat, itu karena kami salah mengucapkan gender, jadi kami mengatur pertunangan masa kecil.\" ”\n\nSarjana muda itu menundukkan kepala dan dengan patuh berkata, \"Mm-hmm, kami bertunangan saat aku berumur tiga tahun. Nona muda, kapan aku akan menikah dengan keluarga?\" ”\n\nCendekiawan muda itu mengepalkan tinjunya: \"Aku akan hidup dari semua orang di ruang ujian dan membunuh mereka!\" ”\n\nIbu mertua: \"Aku dengar dia peringkat pertama di akademi.\" ”\n\nMertua: \"Jika kita bisa menjadi cendekiawan terbaik, bisakah kita naik ke surga bersama ayam dan anjing?\" ”\n\nGadis muda itu berkata, \"Siapa yang mau jadi ayam atau anjing sendiri?\" ”\n\nSarjana Kecil: \"Guk!\" ”\n\nNona muda: \"Kamu?\" ”\n\nSemua orang: Dia mencintainya.\n\nMedan Perang Ujian Kekaisaran: Setelah selesai ujian, istri, jangan main-main denganku, gadis muda adalah kode cheat terkuatku\n\nAktris Ujian Kekaisaran Wanita: Bukankah kalian seharusnya membawa kami terbang? Mengapa hal itu membuat kita semua terlibat? (Teman sekelas perempuan sambil berlatih pertanyaan dengan air mata, menggesekkan sampai tetangga mematikan)\n\nPanduan membaca:\n\n1v1, gaya pengembangan dua arah\n\nKehidupan sehari-hari cenderung terbakar perlahan\n\nBagaimanapun, karena kamu harus mengikuti ujian imperial, akan ada sedikit konten realistis, jadi jika kamu tidak suka, berhati-hatilah\n\nTag isi: novel pertanian, makanan, cerita manis, ujian kekaisaran, siswa terbaik, potret ensemble\n\nPerspektif Tokoh utama, perspektif interaktif Yuan Qinghe, Lu Qingqing, Tokoh pendukung, Lu Yu\n\nRingkasan: Hidup dari orang lain, ujian kekaisaran membunuh semua orang\n\nTema: Bertani hangat, mencintai hidup, belajar dan berusaha maju", "13_b/bkblq"], ["Pengantinku yang bisu", 0, "Hu33", 0, "41.181.57.88.22", "250301", 9448, 197, "Chu Xiu telah menyamar sebagai pria selama bertahun-tahun tanpa kesalahan, sampai keluarganya mengatur pernikahan untuknya.\n\nChu Xiu bingung, \"Meskipun aku berpakaian pria, sebenarnya aku perempuan. Setelah menikah dengan istriku, bagaimana aku bisa tidur dengannya?\" ”\n\nTak terduga, kakak iparnya salah paham, \"Siapa bilang wanita tidak bisa tidur? Bukan berarti kamu tidak punya tangan dan mulut.\" ”\n\nChu Xiu, \"......\"\n\nUntuk mengatasi masalah langsungnya, Chu Xiu menikahi seorang istri cantik dengan harga lima tael perak agar bisa masuk ke keluarga.\n\nIstrinya sangat cantik sehingga memikat, tapi sayangnya, dia bisu dan bahkan tidak bisa menggunakan bahasa isyarat.\n\nPada malam pernikahan mereka, Chu Xiu menyamar sebagai pria, dan pengantin wanita hanya tersenyum tanpa bicara. Setelah tidur semalam, kedua belah pihak sangat, sangat puas!\n\nChu Xiu berpikir, meski pengantin wanita itu tak bisa bicara, erangan teredam sesekali cukup untuk menggoda seseorang—bahkan lebih sulit dikendalikan daripada kefasihan.\n\nDi tirai tempat tidur yang redup, Chu Xiu memeluk pengantin wanita, mengelus punggungnya, mencium telinganya berulang kali, berkata: Aku benar-benar menyukaimu.\n\nBertahun-tahun kemudian, menyamar sebagai pria, Chu Xiu akhirnya memegang kekuasaan besar di istana dan mencapai puncak status tinggi. Secara tidak langsung, dia memulai reformasi untuk mewajibkan wanita mendaftar dan meningkatkan perlakuan mereka.\n\nMenghadapi rasa penasaran publik, Chu Xiu mengakui, \"Sebenarnya, awalnya aku hanya ingin memenangkan kesempatan pengantinku untuk masuk akademi guna belajar bahasa isyarat.\" ”\n\n[Kalau kamu tidak bicara, aku akan bilang semua kata manis mulai sekarang. 】\n\n[Matahari Kecil Chu Xiu (atas) vs. Pengantin Jamur Kecil (bawah)]\n\n[Cerita Manis, Double C]\n\nTag isi: Pasangan yang Dibuat di Surga, Kisah Manis, Wanita Menyamar sebagai Pria, Ujian Kekaisaran, Pernikahan sebelum Cinta\n\nPerspektif Tokoh utama, Chu Xiu, berinteraksi dengan Nian\n\nRingkasan: Istri yang sangat manis!\n\nTema: Orang-orang harus berusaha naik untuk memperjuangkan kekuatan yang layak mereka dapatkan.", "01_b/bjXN7"], ["Perdana menteri wanita pertama di Dawan", "Perdana menteri perempuan terkemuka Dayuan", "Lu Qiu Bai", 0, "181.130.2", "240309", 1500, 166, "\"Suatu hari, aku akan berdiri bersamamu sebagai seorang wanita, dengan martabat.\"\n\n[Cendekiawan Top yang Bersemangat × Wanita Medis yang Dingin dan Bangga]\n\n[Wanita menyamar sebagai pria / Pernikahan sebelum cinta / Lagu Mendatang 'Sembilan Putri Berjuang untuk Tahta']\n\n1. Lu Qiubai awalnya berpikir bahwa ia mungkin akan menghabiskan hidupnya terkurung di kamarnya seperti wanita biasa dari keluarga pejabat sipil.\n\nHingga terjadi tragedi mendadak: saudaranya dituduh secara salah, ayahnya dipenjara, dan ibunya meninggal secara tragis. Dia terluka parah dan nyaris mati, tetapi diselamatkan oleh dokter Jiang Lin, yang sedang menyelamatkan nyawa.\n\nDia terpaksa hidup dengan menyamar, dan pemandangan kematian tragis ibunya menghantui hatinya.\n\nJadi Lu Qiubai memutuskan untuk menyamar sebagai pria, mengikuti ujian kekaisaran, dan memasuki pemerintahan resmi, menunggu hari untuk membersihkan nama keluarga Lu.\n\nKetika mereka bertemu lagi, dia telah lulus ujian kekaisaran, dan masa mudanya penuh semangat. Namun, Jiang Lin, wanita medis yang dulu bercita-cita membantu dunia, terperangkap di kediamannya yang dalam, tak mampu bebas.\n\nLu Qiubai memutuskan untuk melamar sebagai pria sebagai imbalan atas setengah hidup kebebasan dan kebahagiaan.\n\nKemudian, di tangga, dia mengecam kejahatan para menteri pengkhianat, berusaha sendirian menggoyangkan sisa-sisa dinasti sebelumnya selama satu abad, rela mati dalam kematian dan beristirahat di bawah takhta kekaisaran di ibu kota.\n\nJiang Lin yang memberinya secercah harapan.\n\nIa mereformasi sistem, mendukung Permaisuri, dan mendirikan sekolah-sekolah.\n\n\"Suatu hari, aku akan berdiri bersamamu sebagai seorang wanita, dengan martabat.\"\n\n\"Adat dinasti kita selalu tidak adil bagi perempuan. Mereka yang berkuasa mengendalikan pejabatnya, pemerintah mengelola rakyat biasa, bangsawan menindas rakyat biasa, dan ritual mengurung perempuan, mendorong mereka ke ruang dan halaman dalam, menghalangi pandangan mereka ke langit dan bumi. Klaim etiket mereka yang berulang hanyalah ketakutan!\"\n\nPerempuan juga bisa menapaki jalan mereka sendiri.\n\n【Sinopsis2】\n\nDikatakan bahwa sarjana terbaik yang baru terpilih tahun ini sama tamannya dengan Pan An, bahkan pelacur Menara Tingyue pun ikut campur dengan kerumunan dan melemparkan kantongnya.\n\n\"Cendekiawan tertinggi yang baru dinobatkan, Lu Bo, di istana hanyalah kekasih yang setia dan kaki tangan di depan kaisar, menggonggong liar di depan kaisar.\" Inilah yang dikatakan seorang Menteri Departemen Luar Negeri.\n\n\"Aku tidak ingin kau terjebak di lumpur, terkurung di kamar tidurmu. Kau seharusnya menjadi bangau di awan, bukan burung yang terkurung. Aku ingin melindungimu dengan bebas dan tanpa beban dengan caraku sendiri.\" Jiang Lin menatap \"pemuda\" yang anggun di depannya dan berbicara dengan tulus.\n\n\"Ada begitu banyak manfaat menjadi pria di dunia ini. Bahkan urusan menghabiskan hidup secara terbuka denganmu lebih nyaman sebagai pria. Namun aku masih berharap suatu saat aku akan berdiri bersamamu sebagai wanita, dengan martabat?\"\n\n\"Jika kau harus melawan, kau harus berjuang sampai akhir! Jika kita ingin mengejar masa depan, kita harus bersatu sebagai satu! Siapa pun yang mundur hari ini harus jelas keluar dari pintu ini dan tidak pernah kembali. Jalan ini tidak ada jalan kembali! Mulai hari ini, siapa pun di dalam sekte yang memiliki loyalitas yang terbelah, aku akan membunuh mereka! ”\n\n\"Enam Klasik dan berbagai buku mengajarkan orang untuk memperbaiki sifat mereka dan memperjelas kebaikan, membina diri sendiri, dan mengelola keluarga. Apakah ini hanya untuk pria?\"\n\nMenjelajahi sepuluh ribu mil, sepuluh ribu buku puisi, dulu bercita-cita mencapai ambisi yang melampaui pria sejati!\n\nTag isi: Penyamaran, kenaikan cepat, ujian kekaisaran, pertumbuhan, drama serius, intrik politik\n\nKata kunci: Tokoh utama: Lu Qiubai (Lu Bai), Jiang Lin┃Tokoh pendukung: Xue Qingfang, Lu Hong, Lianxin, Xiao Wan, Zheng Chan, Li Shao, Shunniang, Xue Xiangyu┃Lainnya: Pra-rilis \"Dayuan's First Female Judge,\" \"Embracing Mountains and Rivers\" alias \"A Few Stories About the Weak Strategist and the Founding Empress,\" melintasi waktu \"Youyou Luming\"\n\nRingkasan: Menempuh ribuan mil, membaca sepuluh ribu buku\n\nTema: Kemandirian dan kekuatan", "09_b/bjSE8"], ["Suplemen Hua Xu", "Huaxu diangkat sebagai remonstrator", "Shu Zi Qing", 0, "41.181.88.9", "240229", 1833, 544, "Klan dan prajurit, ayah dan ibu, permusuhan dan kontak luas;\n\nMenantu resmi dan kekaisaran, cinta dan kebencian, cinta membara dan mematahkan cinta;\n\nKesatria dan Konfusianisme, kemajuan dan mundur, keluarga dan bangsa serta semua makhluk hidup;\n\nMemilih itu sulit; jalannya terhalang dan panjang.\n\nLebih baik mengambil cambuk dan pulang; suara membaca jelas, dan tidak ada rakyat biasa.\n\nSang Master menutup pintunya dan kembali, membuat ramuan anggur dan bermimpi tentang Huaxu, membuka paviliun untuk mengumpulkan buku-buku yang hilang.\n\nPangeran konsort wanita berwajah dua yang licik x Bai Bi, sang putri patriotik\n\n[Lihat sini! ] Artikel ini memiliki mekanisme pembaruan tambahan. Satu tinjauan panjang dapat ditukar dengan satu bab tambahan; mengumpulkan tiga torpedo air dalam juga dapat ditukar dengan satu bab tambahan. Mulai dari Bab 4, penghitungan berlanjut hingga akhir artikel ini. Saya menyambut semua orang untuk mendukung dengan antusias; semakin banyak Anda mendukung, semakin besar kemenangan saya.\n\n[Tips Membaca]\n\n1. Karya ini adalah kisah sejarah yang berlatar Dinasti Song Utara. Karya ini menghormati sejarah dan berusaha meneliti secara tekstual, menampilkan banyak tokoh sejarah. Namun juga menggabungkan beberapa kreasi pribadi. Terimalah koreksi yang beralasan, bukan tuduhan dari mereka yang tidak berdasar atau hanya setengah memahami sejarah.\n\nCerita ini sama sekali tidak mengubah jalannya sejarah; tidak ada melintasi waktu atau latar fantasi lainnya, tetapi mengandung elemen seni bela diri dan tidak memengaruhi perkembangan sejarah selanjutnya. Dengan ini diperjelas!\n\nSelain itu, orang Song sangat menekankan pentingnya menghindari tabu; mengkritik setiap detail dalam menulis sangat merepotkan. Untuk kemudahan, saya menulis novel demi kemudahan, jadi saya tidak repot-repot dengan hal-hal itu untuk membuat karya yang lebih baik.\n\n2. Salah satu tokoh utama wanita adalah pangeran wanita yang menyamar sebagai pria, dan penampilannya yang realistis bisa menipu kebanyakan orang. Tidak terlalu kuat, tidak terlalu kuat, tapi dari sudut pandang dominan, kamu bisa saja diserang balik. Kalau tidak suka, jangan masuk.\n\n3. Akan ada pilihan tentang hubungan, tapi pada akhirnya, tetap 1 lawan 1, dengan komitmen seumur hidup.\n\n4. Pembaruan diperbarui setiap hari Selasa, Kamis, Sabtu, dan Minggu; pembaruan harian direkomendasikan selama hari libur, dengan pembaruan tambahan jika tersedia. Informasi pembaruan tersedia di situs web penulis.\n\nCerita ini akan menjadi viral pada hari Selasa depan (7 Maret 2023), dengan tiga bab yang diperbarui secara berurutan!\n\nFavorit penulis sangat penting. Silakan klik dan tandai mereka→ Rumah Gunung Beiyuan\n\nNama Weibo: Shu Ziqing - Han Jie, digunakan untuk komunikasi harian dan pesan penting.\n\nTag isi: Marquis Istana, Penyamaran Wanita sebagai Pria, Ujian Kekaisaran, Pengadilan, Drama Serius\n\nKata kunci: Tokoh utama: Han Jiayan, Zhao Yinghong ┃ Pendukung Tokh: Zhang Su'er, Zhang Dun, Xie Sheng, Su Zhe, Su Shi, Zhao Xu, Permaisuri Janda Gao, Han Zhongyan ┃ Lainnya: Pembunuh Song Utara\n\nRingkasan: Menantu Perempuan Kekaisaran dari Dinasti Song di Retakan Sejarah\n\nTema: Konfusianisme sebagai permukaan, Dao sebagai tulang, Mo sebagai jiwa.", "29_b/bjS3R"], ["Setelah saudara iparnya menikah dengan perdana menteri yang jahat,", "Setelah menikahi perdana menteri jahat menggantikan saudaranya,", "Jiu Huang Shu", 1, "181.2.9", "220626", 4419, 437, "Keluarga Gu memiliki anak kembar: kakak laki-laki Gu Yan lemah dan sakit, dibesarkan di Jiangnan dan tidak dikenal siapa pun. Adik perempuan Gu Que menggantikannya, masuk Akademi Kekaisaran dan bahkan lulus ujian kekaisaran.\n\nKeluarga Gu dan Yan telah bertunangan sejak kecil. Perdana Menteri Yan Luo adalah saudara iparnya, dan keluarganya memintanya menikah menggantikan saudaranya.\n\nSebelum memasuki kamar pengantin, orang tuanya berulang kali memperingatkannya: jangan buka pakaian saat tidur, dan jangan biarkan ahli fisik mengetahui bahwa kamu adalah anak perempuan.\n\nGu Que adalah pedagang Taobao di abad ke-21. Secara tak terduga, ia pergi ke Dawei, dan toko Taobao masih terngiang di benaknya.\n\nYan Xiang duduk di tempat tidur, kulitnya dingin dan tulang seperti giok, tangannya ramping dan berbentuk tubuh. Gu Que mendekat dan bertanya, \"Tanganmu terlihat bagus. Bolehkah aku memasang manicure kalian, ya?\" ”\n\nDengan kuku yang sempurna, wajah yang biasanya dingin dan dingin kini memiliki beberapa tanda harimau kecil di kukunya.\n\nKemudian, Gu Que mencoba memikat wajahnya setiap malam tanpa melepas pakaian atau menyelesaikan pernikahan.\n\n\"Yan Xiang, kamu pakai seragam sekolah?\" Kami semua memakai seragam sekolah di sana. Kalau kamu punya bentuk tubuh yang bagus, kamu bisa coba. ”\n\n\"Yan Xiang, malam yang panjang itu panjang, mau teh susu?\"\n\n\"Yan Xiang, malam ini sunyi. Mari makan es krim.\"\n\n* Double C, pernikahan dulu, cinta nanti.\n\n*Perdana Menteri Yandere Yan Luo VS Lord Gu kecil yang lembut, manis, dan patuh.\n\nTag isi: melintasi waktu, terlahir kembali, perempuan menyamar sebagai laki-laki\n\nKata kunci: Tokoh utama: Gu Que, Yan Luo ┃ Tokoh pendukung: ┃ Lainnya:\n\nRingkasan: Setelah menikah menggantikan saudaranya.\n\nTema: Jujurlah dan nikmati hidup.", "b/bjL2n"], ["Catatan kehidupan kuno seorang alfa", "Catatan kuno tentang kehidupan seorang alpha", "Ren Xing Zao", 1, "181.2.9", "210820", 10000, 239, "Alpha Shen Qingshu bertransmigrasi menjadi pewaris laki-laki yang menyamar sebagai tuan muda keluarga Bo,\n\nBaiklah, masuk ke jabatan resmi melalui ujian kekaisaran dan menghidupkan kembali kediaman Marquis adalah tugas kita.\n\nTapi bagaimana dia masih punya tunangan yang bertunangan dengannya?\n\nDia hanya ingin tetap sendiri, mencoba segala cara untuk membatalkan pertunangan, tapi malah digoda tunangannya dan bersandiwara, jadi dia harus menjaga jarak setelah menikah.\n\nShen Qingshu: Pria dan wanita harus menghindari kontak fisik, jauhi aku.\n\nLin Weizhi: Tapi bukankah kamu seorang kasim?\n\nAwalnya mereka berdua tidak berhubungan keluarga, tapi kemudian Shen Qingshu menemukan bahwa istrinya sebenarnya bisa menggantikan penekan, membantunya tenang selama masa sensitifnya. Tidak bisa, dia tidak punya pilihan selain tanpa malu mengikuti Lin Weizhi.\n\nShen Qingshu: Bolehkah aku menggendongmu saat tidur?\n\nLin Weizhi: Apa yang terjadi padamu soal menjauh dariku?\n\nShen Qingshu: Tolong jangan salah paham, aku hanya datang di beberapa hari dalam sebulan.\n\nLin Weizhi:\n\nKemudian, saat Lord Shen menghadiri istana, topi dan jubah resminya tampak berwibawa, wajahnya benar-benar seperti giok merah vermilion. Hmm... Lebih baik jika tidak ada bekas ciuman di belakang leher.\n\n\"Jadi ketertarikanmu padaku tidak terbatas pada masa sensitifku.\"\n\nPS: Ini berkembang perlahan, Sinopsis tidak berguna, pada dasarnya pernikahan sebelum cinta, dengan beberapa elemen ujian kekaisaran dan karier resmi.\n\nPembaruan harian, tidak ada permintaan cuti tambahan.", "pm/h5gx"], ["Juara miskin istri kaya sang putri", "Sarjana miskin putri dan wanita kaya", "San Zui Tai Bai", 0, "181.21.2.19.112.9", "201125", 3822, 56, "Seorang kekasih muda yang cerdas, cerdas, seorang cendekiawan top x putri yang lembut, rasional, dan pekerja keras\n\nSebuah cerita tentang era fiksi di mana pencetak skor tertinggi bersikeras menjadi putri kaya dan dengan sukarela menjadi gadis yang sok bersorak. dan saling menyerang\n\nTag isi: Kekasih muda, pasangan yang sempurna, bangkit dengan cepat, ujian kekaisaran\n\nKata kunci: Tokoh utama: Fu Xiaobai, Zhao Yuer ┃ Tokoh pendukung: Seperti Nona Qing, Zhao Qilin, qin, catur, kaligrafi, lukisan ┃ Lainnya: Tidak ada\n\nRingkasan: Selesai melempar bunga\n\nTema: Pindas, cerdas, dan energik, kekasih muda, sarjana kecil top x dingin di luar tapi rasional di dalam, kekasih dan putri yang lebih tua", "h10f"], ["Ayah mertua Raja Naga ingin menenggelamkanku [melintasi waktu]", "Ayah mertua Raja Naga ingin menenggelamkanku [melintasi waktu]", "Bao Xi", 1, "41.181.88.27.139.192", "201112", 3202, 109, "Zhuo Su, seorang pengacara wanita muda abad ke-21, merasa dirinya terlalu sengsara!\n\nYang lain bertransmigrasi menjadi gadis muda, permaisuri, atau putri, tapi aku berakhir sebagai wanita malang yang menyamar sebagai pria yang belajar siang dan malam untuk mengikuti ujian kekaisaran.\n\nSuatu hari, dia menemukan seorang gadis muda—dia adalah putri tidak sah Raja Naga—Long Yi.\n\nLong Yi mengayunkan cambuk emas melintasi langit dan bumi, meledakkan gunung-gunung abadi, menghancurkan kaisar, bersaing dengan putri untuk mendapatkan suami, menggunakan segala macam perbuatan jahat, dan tanpa hati mengatakan kepada Zhuo Su bahwa dia hanya punya delapan tahun lagi untuk hidup.\n\nZhuo Su awalnya mengira bahwa setelah transmigrasi, dia pasti akan menjadi yang terpilih, yang ditakdirkan untuk membuat nama di Dinasti Rong, tetapi ...... Ini adalah irama kematian yang terlalu cepat!\n\nDan ketika Long Yi pertama kali melihat Zhuo Su, dia tahu bahwa dia adalah saudara rubah roh yang seharusnya dibawa Zhuo Su ke dasar lautan tanpa batas untuk bersembunyi.\n\nMereka memasuki Laut Timur, pergi ke Penglai, naik ke Istana Surgawi, dan turun ke dunia bawah, menghadapi angin dan ombak, menembus kesulitan dan kesulitan...... Namun, setelah semua keributan ini, Long Yi lupa jalan menuju Laut Tanpa Batas.\n\nManiak cinta istri, wanita menyamar sebagai pria, pria muda dan anjing karier × naga Azure kecil yang dominan, garang, tanpa ampun, pendiam\n\nPanduan membaca:\n\n[1] Di awal cerita, Zhuo Su / Linghu Su sudah bertransmigrasi delapan tahun lalu, dan Long Yi adalah naga muda berusia tujuh puluh tahun.\n\n[2] Linghu Su awalnya lebih menyukai laki-laki; Long Yi tidak memiliki orientasi khusus, hanya manusia.\n\n[3] Garis waktu bermula hingga zaman kuno dan hingga masa kini; kisah ini dimulai pada dinasti tertentu dan tahun di tengah.\n\n[4] Sejarah alternatif, mitos alternatif, tidak perlu penelitian sejarah.\n\n【5】1v1, HE。\n\nTag isi: Supernatural dan supranatural, cinta yang berdedikasi, melintasi waktu, berdandan silang\n\nKata kunci: Tokoh utama: Linghu Su, Long Yi ┃ Tokoh pendukung: Lin Yi, dewa dan Buddha dari seluruh langit ┃ Lainnya:\n\nRingkasan: Naga kecil domestik, online berusaha mengambilnya.\n\nTema: Beranda", "h1sg"]];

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
const GS: number[] = [0, 0, 0, 0, 0, 0, 0, 0];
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
        <div className="bk-dtags"><div className="bk-lbl">Tag</div>{b.tagNames.map((t, i) => <a key={i} className="bk-tag" href={withBase("/52shuku/52shuku-tag-" + String(b.tags[i]).padStart(3, "0") + "/")}>{t}</a>)}</div>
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
  const shelves = NAV.filter((x) => x.key !== "home");
  return (
    <>
      <div className="bk-stats">
        <div className="bk-stat"><b>{fmtNum(INFO.total)}</b><small>novel GL</small></div>
        <div className="bk-stat"><b>{INFO.shelves}</b><small>rak katalog</small></div>
        <div className="bk-stat"><b>{fmtNum(INFO.counted)}</b><small>dengan jumlah halaman</small></div>
      </div>
      <div className="bk-range">Rentang tanggal: {INFO.range} · diurutkan dari yang terbaru</div>
      <div className="bk-sect"><span>Tag terpopuler</span><i /></div>
      <div className="bk-toptags">{INFO.top.map(([t, c], i) => <span key={i} className={"bk-tag" + (i % 2 ? " coral" : "")}>{t} · {fmtNum(c)}</span>)}</div>
      <div className="bk-sect"><span>Rak katalog</span><i /></div>
      <div className="bk-toc">
        {shelves.map((x, i) => x.url
          ? <a key={x.key} href={withBase(x.url)}><span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{x.title}</span><small>{x.sub}</small></a>
          : <span key={x.key}><span className="bk-tocn" style={{ background: i % 2 ? CORAL : TEAL }}>{x.title}</span><small>{x.sub}</small></span>)}
      </div>
      <div className="bk-help">
        <b>Cara pakai:</b> buka salah satu rak, lalu gulir ke bawah. Buku berikutnya muncul sendiri. Ketuk sebuah buku untuk melihat sinopsis, tag, dan tombol <i>Buka di 52shuku ↗</i>. Kotak pencarian dan filter tag berlaku untuk rak yang sedang dibuka.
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
  ".bk-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}",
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
  "@media (min-width: 760px){.bk-toc{grid-template-columns:1fr 1fr}.bk-root{padding:16px}.bk-title{font-size:36px}}",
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
