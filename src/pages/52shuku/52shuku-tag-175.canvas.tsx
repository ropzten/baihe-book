import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Terlahir kembali · Wanita menyamar jadi pria";
const SUMMARY = "Rak tag Terlahir kembali · Wanita menyamar jadi pria katalog novel GL 52shuku: 10 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Terlahir kembali · Wanita menyamar jadi pria";
const SUB = "10 novel · tag Terlahir kembali · Wanita menyamar jadi pria · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Masuk ke dunia novel", "sub": "438 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Melintasi waktu · Zaman kuno", "sub": "405 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Melintasi waktu · Yuri modern", "sub": "340 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Lintas dunia cepat", "sub": "298 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kisah gaib", "sub": "287 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Melintasi waktu · Masuk ke dunia novel", "sub": "258 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Variety show", "sub": "243 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Bertani dan membangun hidup", "sub": "218 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Terlahir kembali · Zaman kuno", "sub": "179 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Melintasi waktu · Sistem", "sub": "164 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Terlahir kembali · Dunia hiburan", "sub": "127 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Terlahir kembali · Yuri modern", "sub": "127 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "Melintasi waktu", "sub": "120 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Misteri", "sub": "117 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Siaran langsung", "sub": "105 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Kuliner", "sub": "101 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Dunia kerja", "sub": "95 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Kekasih yang setia", "sub": "87 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Identitas rahasia", "sub": "85 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Pewaris sejati dan palsu", "sub": "85 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Hubungan kontrak", "sub": "82 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Terlahir kembali · Manis dan dimanja", "sub": "75 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Terlahir kembali · Masuk ke dunia novel", "sub": "72 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Terlahir kembali", "sub": "62 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Ajang pencarian bakat", "sub": "57 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Permainan tanpa batas", "sub": "57 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Dunia persilatan", "sub": "54 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Gim daring", "sub": "45 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Nikah rahasia", "sub": "44 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Putri duyung", "sub": "39 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Intrik istana", "sub": "36 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Nikah kilat", "sub": "36 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Melintasi waktu · Kiamat dan antariksa", "sub": "35 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Vampir", "sub": "35 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Kencan daring", "sub": "34 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Terlahir kembali · Kiamat dan antariksa", "sub": "32 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Robot tempur", "sub": "27 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Siluman rubah", "sub": "27 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Kepribadian ganda", "sub": "25 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Melintasi waktu · ABO", "sub": "24 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Guru", "sub": "22 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}, {"key": "t143", "title": "Melintasi waktu · Wanita menyamar jadi pria", "sub": "22 novel", "url": "/52shuku/52shuku-tag-143/", "current": false}, {"key": "t144", "title": "Dokter", "sub": "21 novel", "url": "/52shuku/52shuku-tag-144/", "current": false}, {"key": "t145", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-145/", "current": false}, {"key": "t146", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-146/", "current": false}, {"key": "t147", "title": "Berganti jenis kelamin", "sub": "20 novel", "url": "/52shuku/52shuku-tag-147/", "current": false}, {"key": "t148", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-148/", "current": false}, {"key": "t149", "title": "Melintasi waktu · Melahirkan anak", "sub": "20 novel", "url": "/52shuku/52shuku-tag-149/", "current": false}, {"key": "t150", "title": "Esports", "sub": "19 novel", "url": "/52shuku/52shuku-tag-150/", "current": false}, {"key": "t151", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-151/", "current": false}, {"key": "t152", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-152/", "current": false}, {"key": "t153", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-153/", "current": false}, {"key": "t154", "title": "Tukar jiwa", "sub": "19 novel", "url": "/52shuku/52shuku-tag-154/", "current": false}, {"key": "t155", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-155/", "current": false}, {"key": "t156", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-156/", "current": false}, {"key": "t157", "title": "Terlahir kembali · Sistem", "sub": "18 novel", "url": "/52shuku/52shuku-tag-157/", "current": false}, {"key": "t158", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-158/", "current": false}, {"key": "t159", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-159/", "current": false}, {"key": "t160", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-160/", "current": false}, {"key": "t161", "title": "Dunia perempuan berkuasa", "sub": "16 novel", "url": "/52shuku/52shuku-tag-161/", "current": false}, {"key": "t162", "title": "Terlahir kembali · Bertani dan membangun hidup", "sub": "16 novel", "url": "/52shuku/52shuku-tag-162/", "current": false}, {"key": "t163", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-163/", "current": false}, {"key": "t164", "title": "Idola", "sub": "14 novel", "url": "/52shuku/52shuku-tag-164/", "current": false}, {"key": "t165", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-165/", "current": false}, {"key": "t166", "title": "Cthulhu", "sub": "13 novel", "url": "/52shuku/52shuku-tag-166/", "current": false}, {"key": "t167", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-167/", "current": false}, {"key": "t168", "title": "Olahraga", "sub": "13 novel", "url": "/52shuku/52shuku-tag-168/", "current": false}, {"key": "t169", "title": "Seleb internet", "sub": "13 novel", "url": "/52shuku/52shuku-tag-169/", "current": false}, {"key": "t170", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-170/", "current": false}, {"key": "t171", "title": "Dunia mode", "sub": "11 novel", "url": "/52shuku/52shuku-tag-171/", "current": false}, {"key": "t172", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-172/", "current": false}, {"key": "t173", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-173/", "current": false}, {"key": "t174", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-174/", "current": false}, {"key": "t175", "title": "Terlahir kembali · Wanita menyamar jadi pria", "sub": "10 novel", "url": "/52shuku/52shuku-tag-175/", "current": true}, {"key": "t176", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-176/", "current": false}, {"key": "t177", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-177/", "current": false}, {"key": "t178", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-178/", "current": false}, {"key": "t179", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-179/", "current": false}, {"key": "t180", "title": "Terlahir kembali · Balas dendam", "sub": "8 novel", "url": "/52shuku/52shuku-tag-180/", "current": false}, {"key": "t181", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-181/", "current": false}, {"key": "t182", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-182/", "current": false}, {"key": "t183", "title": "Pengacara", "sub": "7 novel", "url": "/52shuku/52shuku-tag-183/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Masuk ke dunia novel", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Melintasi waktu · Zaman kuno", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Melintasi waktu · Yuri modern", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Kisah gaib", "Manis dan dimanja · Lintas dunia cepat", "Melintasi waktu · Masuk ke dunia novel", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Variety show", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Bertani dan membangun hidup", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Terlahir kembali · Zaman kuno", "Tokoh tumbal", "Melintasi waktu · Sistem", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Terlahir kembali · Dunia hiburan", "Terlahir kembali · Yuri modern", "Kiamat", "Melintasi waktu", "Misteri", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Siaran langsung", "Kuliner", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Dunia kerja", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Kekasih yang setia", "Identitas rahasia", "Pemalas", "Pewaris sejati dan palsu", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Hubungan kontrak", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Terlahir kembali · Manis dan dimanja", "Yuri zaman kuno · Wanita menyamar jadi pria", "Terlahir kembali · Masuk ke dunia novel", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Terlahir kembali", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Ajang pencarian bakat", "Permainan tanpa batas", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Yuri modern · Rujuk kembali", "Dunia persilatan", "Zombie", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Gim daring", "Yuri modern · Tokoh utama uke", "Nikah rahasia", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Putri duyung", "Guru dan murid", "Intrik istana", "Licik di balik senyum", "Nikah kilat", "Yandere", "Melintasi waktu · Kiamat dan antariksa", "Vampir", "Era Republik Tiongkok", "Kencan daring", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Terlahir kembali · Kiamat dan antariksa", "Intrik kekuasaan", "Yuri modern · Sistem", "Robot tempur", "Siluman rubah", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Kepribadian ganda", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Melintasi waktu · ABO", "Metafisika", "Guru", "Manis dan dimanja · CEO keluarga kaya", "Melintasi waktu · Wanita menyamar jadi pria", "Dokter", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Berganti jenis kelamin", "Lintas anime", "Melintasi waktu · Melahirkan anak", "Esports", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Tukar jiwa", "Membaca pikiran", "Mengelola usaha", "Terlahir kembali · Sistem", "Dunia hiburan Korea", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Dunia perempuan berkuasa", "Terlahir kembali · Bertani dan membangun hidup", "Dibenci semua orang", "Idola", "Kesayangan semua orang", "Cthulhu", "Fanfiksi Impian Paviliun Merah", "Olahraga", "Seleb internet", "Sentinel dan Guide", "Dunia mode", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Lintas film Barat", "Terlahir kembali · Wanita menyamar jadi pria", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Terlahir kembali · Balas dendam", "Ujian kekaisaran", "Bangsa serangga", "Pengacara"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Rutinitas seribu lapis Perdana Menteri cinta pertama", "Trik berlapis perdana menteri di pujaan hati", "Zuo Ye Wei Gui", 1, "43.57.175", "241109", 3479, 473, "Keluarga Qin dan Lin telah bertunangan sejak kecil. Qin Xiang berpura-pura menjadi saudara laki-lakinya yang sekarat dan pergi ke Luoyang untuk mencari saudara iparnya demi membawa keberuntungan. Sambil memegang tanda pertunangan, dia diminta dan masuk ke 'Lin Mansion' untuk mencari keluarganya.\n\nKakak ipar dingin dan dingin, tersenyum sambil berkata, \"Lusa, kita akan menikah, tapi hanya di pernikahan, bukan di kamar pengantin.\" ”\n\nDua hari berlalu, dan pada malam pernikahan, saudara ipar bertanya lagi, \"Maukah kamu menciumku?\" ”\n\nQin Xiang tidak akan melakukan itu. Mereka sepakat hanya menikah, bukan kamar pengantin. 'Hanya pernikahan' tidak termasuk item ini.\n\nKakak ipar berkata, \"Aku akan mengajarimu.\" ”\n\nSetelah pernikahan, seseorang memberitahu Qin Xiang bahwa ini adalah kediaman Perdana Menteri, bukan kediaman Lin.\n\nQin Xiang lari dengan panik.\n\nNamun Yun Qian, saudara ipar palsu dan perdana menteri asli, berkata, \"Kita sekarang memiliki ikatan fisik; kita tidak bisa memutuskan pertunangan.\" ”\n\nJika dia tidak bisa memutuskan pernikahan dengan kediaman Perdana Menteri, apa yang harus dilakukan dengan pernikahan keluarga Lin?\n\n-----\n\nYun Qian menjalani kehidupan baru, dan saat terbangun, bertemu Permaisuri Qin Xiang, yang membawa bencana bagi negara dan menggulingkan istana di kehidupan sebelumnya.\n\nDia pikir permaisuri muda itu jahat, tapi tak terduga, dia adalah wanita cantik bodoh yang akan pergi ke pintu yang salah bahkan saat mencoba mencari pernikahan atas nama saudaranya.\n\nQin Xiang masih muda dan berpikiran murni, jadi dia bisa diajari perlahan. Dia bisa mengamati siang dan malam, dan jika ada yang salah, dia bisa menghentikan bencana itu sejak awal.\n\nKemudian, dia berusaha keras mengawasinya dengan seksama, berpura-pura sakit dan lemah, dan mengembangkan penyakit yang 'mati jika dia meninggalkan Qin Xiang.'\n\nTidak ada obat untuk itu.\n\nNanti......\n\n\"A Xiang, aku pusing.\"\n\n\"Axiang, aku tidak enak badan.\"\n\n\"Axiang, aku hampir pingsan.\"\n\nQin Xiang: \"......\" Sepertinya aku bisa 'membawa kesialan pada istriku.' Orang yang sehat sebelum menikah menurunkan berat badan setiap hari.\n\n*Pada tahap akhir, Qin Xiang memiliki ingatan yang mencakup tiga kehidupan, dan setelah sedikit menyesal, dia mendapatkan kembali pasangannya.\n\n* Double C.\n\nTag isi: Dengan takdir, anak kesayangan surga, kelahiran kembali, wanita menyamar sebagai pria, santai, pernikahan dulu, cinta kemudian\n\nKata kunci: Tokoh utama: Qin Xiang, Yun Qian ┃ Tokoh pendukung: ┃ Lainnya:\n\nRingkasan: Dengan bingung mengadakan upacara pernikahan.\n\nTema: Hidup berdampingan yang harmonis.", "09_b/bjVRE"], ["Hidup putri sulung", "Hidup Putri", "Ming Yu", 0, "43.89.175", "240213", 2220, 176, "Jiang Ci dan Li Chenglin hanya pernah bertemu beberapa kali, tetapi pada hari dia diperintahkan untuk mati, Putri Kerajaan yang biasanya bermartabat dan tenang itu untuk pertama kalinya terjerumus ke dalam kekacauan, berani melawan pengkhianatan dan memimpin pasukan membobol penjara, memanggilnya dengan julukan dan memeluknya di depan semua orang.\n\nSaat itulah dia menyadari bahwa wajahnya tak akan pernah bisa dilupakan.\n\nSetelah terlahir kembali, Jiang Ci melangkah dengan hati-hati, mendekati Li Chenglin secara aktif.\n\nDia ingin menggunakan wajahnya untuk menipu, menipu, dan merayunya, dan selama dia bisa mencapai tujuannya, bahkan pengganti pun tidak peduli.\n\nDia mendorongnya untuk memberontak dan naik tahta, tetapi ketika dia bersikeras menjadikannya permaisuri, dia berpura-pura mati dan mencoba melarikan diri.\n\nTak terduga, Li Chenglin, seolah marah dan enggan menguburnya, memeluk \"mayat\" Chenglin setiap malam saat ia tertidur, berbisik di telinganya hampir gila:\n\n\"A Ci, karena kau memprovokasiku, jangan pernah berpikir untuk kabur. Bahkan dalam kematian, kau akan selalu menjadi milikku. ”\n\nPanduan membaca:\n\n★ Riwayat alternatif, campur aduk, pengaturan pribadi apa pun, mohon jangan verifikasi\n\n★ Bukan pemeran ganda sungguhan; pemeran utama wanita disalahpahami sejak awal\n\n★ Sampul ini adalah template yang dibeli oleh Departemen Seni dan tidak eksklusif diizinkan\n\n★ Baca ceritanya hanya untuk bersenang-senang; jika Anda tidak suka, silakan keluar segera. Tidak ada panduan menulis yang diterima", "13_b/bjSpg"], ["Menteri yang berkuasa", "seorang menteri yang berkuasa", "Gu Zhou Zhu Jiu", 0, "43.72.118.89.18.102.175", "231230", 1012, 150, "Gaya kuno intrik politik, alur cerita, berdandan wanita, kekasih muda, naksir rahasia, menikah dengan suami tapi sebenarnya kemurnian, penguasa dan menteri, guru dan murid cinta, kebencian, dan penebusan bersama.\n\nTahap awal: Grand Tutor dan putri yang polos dan setia, yang tampak lembut dan halus namun sebenarnya kejam\n\nTahap selanjutnya: Master Tahanan (Grand Tutor) & Permaisuri Gila (Putri)\n\nBai Ziyu: Terlahir kembali dengan kebencian yang dalam, dia memanjat langkah demi langkah dari lumpur menuju puncak kekuasaan, menyamar sebagai makhluk abadi seperti pria terhormat, dengan hati-hati mengatur segalanya agar semua yang ternoda darahnya membayar harganya.\n\nDia menyaksikan anak polos dan romantis itu perlahan menjadi tak dikenali di tengah kejatuhan negara dan keluarganya, sampai dia menjadi pembalas balas dendam seperti dirinya, hanya untuk menyadari betapa salahnya hidup ini.\n\nPedang panjang itu menusuk hatinya; dia tidak membencinya; dia lebih memilih digiling menjadi abu, tidak mencari apa-apa selain kehilangan atau hutang......\n\nXia Yanxi: Sejak kecil, dia mengaguminya selama sepuluh tahun penuh, melihatnya menikah dan membuat masalah. Beberapa mengatakan dia pendeta yang kejam dan pengkhianat, yang lain bilang dia menteri setia di masa sulit, tapi di hatinya, Guru Agung selalu seorang pria terhormat, lembut dan murni seperti giok, sebersih dan sejelas dewa yang sah, membuatnya merasa malu di mata yang maha melihat itu.\n\nDia pikir hidupnya mungkin hanya murid bodoh, tapi dia tidak pernah menyangka bahwa pada akhirnya, guru ini, yang tampak seperti abadi sejati, ternyata adalah pengkhianat licik dengan niat jahat, dan wanita yang menyamar!\n\nDalam keputusasaan, didorong ke takhta kaisar, dia memandang rendah wanita yang telah menipunya selama sepuluh tahun, hidup dan kematiannya tergantung dalam sekejap matanya......", "30_b/bjRAk"], ["Dokter kuno Yu Fang", "Resep obat kuno", "Na Zhi Yang", 0, "43.89.64.175", "231004", 1503, 100, "Seorang dokter ilahi kuno jatuh cinta pada tokoh utama wanita jenderal, dan aliansi kuat mereka sulit dibedakan. Ahli Bedah Yu Fang dan jenderal wanita Lu Yu bertemu dan jatuh cinta di bawah tikungan takdir. Cerita berlanjut hingga akhir, hanya untuk menyadari bahwa sejak lahir, takdir mereka telah terikat erat!\n\nSingkatnya, semuanya sudah ditakdirkan!\n\nTag isi: Berpakaian silang, ketegangan dan misteri, kehidupan masa lalu dan masa kini\n\nKata kunci: Tokoh utama: Yu Fang; Lu Yu ┃ Tokoh pendukung: Gerimis; Lu Chi; Ji Qingyang ┃ Lainnya: Huangdi Waijing; Yu Fu; Kelahiran kembali; Ketegangan; Lily", "b/bjQ4e"], ["Gadis sekolah itu melangkah semakin jauh dalam menyamar sebagai seorang pria", "Idola sekolah ini semakin jauh dalam menyamar sebagai anak laki-laki", "Yu Yi", 1, "6.43.175", "230716", 3654, 106, "Teliti dan acuh tak acuh, kecantikan kampus × idola kampus yang berani dan sembrono\n\nSu Weishi meninggal, lalu terlahir kembali.\n\nDia terlahir kembali sebagai siswa SMA berusia tujuh belas tahun yang menyamar sebagai laki-laki, dan dalam kehidupan lain, dia terus melangkah lebih jauh di jalan berdandan wanita.\n\nEntah kenapa, ia menjadi idola sekolah, lalu entah kenapa, ia menjadi bintang muda yang populer.\n\nOrang yang terlibat berkata: Itu sangat tiba-tiba.\n\n┄┄\n\nTema: Hidup itu cerah, dan semuanya menyenangkan", "b/bjPBi"], ["Ke mana pun Anda pergi", "dan keberadaannya tidak dipertanyakan", "Lan Zhen", 1, "43.10.143.175", "230527", 1963, 95, "Pendahuluan Buku: Judul asli: \"Setelah Menjadi Pengungsi, Saya Menjadi Sasaran Seorang Putri yang Terlahir Kembali\"\n\nLu Yiheng, seorang jurusan sejarah, melakukan perjalanan ke sebuah dinasti fiksi dan harus mengatur ulang sejarah dalam pikirannya.\n\nTanpa ingatan pemilik asli, dia menemukan bahwa dia adalah bos yang berpakaian wanita dan melarikan diri dari bahaya.\n\nLu Yiheng: Aku dalam masalah besar, TAT\n\nLu Yiheng: Dimulai dengan pakaian pria yang lusuh, mengandalkan kecerdikan saat sesuatu terjadi.\n\nDalam kehidupan sebelumnya, Zhu Changzhou berhati-hati dalam kata-kata dan tindakannya, tetapi akhirnya terperangkap di kamar dalamnya. Setelah terlahir kembali, ia menunjukkan ketajamannya dan diangkat menjadi komandan serta marquis.\n\nZhu Changzhou: Jelaskan kepada saya, apa arti memiliki pencapaian besar yang mengalahkan sang guru?\n\nUntuk menghindari pernikahan yang diatur, Zhu Changzhou meminta Lu Yiheng untuk berpura-pura bertunangan dengannya.\n\nLu Yiheng: Jangan cari suamimu di antara para pengungsi!\n\nMenyamar sebagai pria · Serius bicara omong kosong · Transmigrasi · Pengungsi · Lu Yiheng × Peri cantik · Berpura-pura tidak tahu apa-apa tapi tetap mengerti · Kelahiran Kembali · Putri keluarga militer · Zhu Changzhou\n\nLu Yiheng (ragu): \"Nona, apakah Anda pernah mengenali saya?\" ”\n\nZhu Changzhou: \"Hmm...... Mungkin ada nama di register pernikahan. ”\n\nLu Yiheng: ???\n\nLu Yiheng: !!\n\nLu Yiheng: \"Kamu—bagaimana kamu juga belajar mengarang cerita......\"\n\n\"Aku kemudian belajar bahwa ilusi terbesar di dunia ini adalah Bodhisattva menundukkan pandangannya sementara Marsekal menundukkan kepala.\"\n\nNilai-nilai Tokoh utama tidak mewakili nilai-nilai penulis.", "b/bjOWv"], ["Terlahir kembali di aula bahagia", "Terlahir kembali di aula pernikahan", "Huo Xu You Yi Tian", 1, "43.89.175", "201102", 5774, 206, "Lin Yun terlahir kembali, terlahir kembali di aula pernikahan tempat ia menikahi musuh bebuyutannya, Xia Han.\n\nDia dengan bingung melakukan upacara pernikahan, hanya untuk menyadari bahwa orang yang dia ikuti adalah Xia Han!\n\nSaat menyadari dirinya menyamar sebagai pria, Lin Yun tak bisa menahan tawa terbahak-bahak, mengejek Xia Han karena menikahi wanita\n\nSaat dia sadar dan menyadari dia telah menikahinya, senyum Lin Yun membeku di wajahnya......\n\nPembantu A (dengan nada meremehkan): Kasihan wanita muda, baru saja menikah dengan seorang pria tampan.\n\nPembantu B (dengan rasa tidak puas hati): Orang ini memiliki kulit tebal dan selalu melekat padanya.\n\nMaid Bing (menyelesaikan): Dia masih berani tersenyum!\n\nSenyum kaku Lin Yun retak...\n\nRingkasan: Ini sebenarnya adalah proses seorang tsundere yang memiliki perasaan pada seseorang tanpa menyadarinya, dan setelah menyembunyikan gebetan rahasianya dengan sangat baik dan melewatkannya, mereka terpaksa mengikat diri dan menemukan rahasia bersama.\n\nTag isi: Pasangan cinta-benci, kelahiran kembali, cerita manis, wanita menyamar sebagai pria\n\nKata kunci: Tokoh utama: Lin Yun, Xia Han ┃ Tokoh pendukung: ┃ Lainnya: Rebirth, musuh bebuyutan, gl", "h1mG"], ["Permaisuri, dia terlahir kembali", "Pangeran konsort telah terlahir kembali", "Huo Xu You Yi Tian", 1, "43.49.175", "201102", 7147, 309, "Song Ting meninggal menyelamatkan tunangannya, Putri Mingda, dan meninggal hanya untuknya.\n\nSejak awal, dia adalah orang yang berutang padanya—menyamar sebagai pria untuk menipu putri kecil itu ke dalam hatinya, dan mati untuknya dianggap sebagai kompensasi.\n\nSong Ting meninggal tanpa penyesalan, tapi tak terduga, saat ia menutup dan membuka matanya, sepuluh tahun berlalu, dan ia terlahir kembali sebagai orang lain.\n\nHidup kembali, tanpa ada yang salah, Song Ting memutuskan untuk meninggalkan masa lalu dan memulai hidup baru. Tak terduga, pada hari pertama kelahiran kembali, ia mendapati dirinya \"di bawah awan hijau,\" dan putri kecilnya sebenarnya telah melahirkan seorang anak anumerta......\n\nSong Ting: \"......\"\n\nSong Ting: \"??? ”\n\nSong Ting: \"!! ”\n\nSong Ting (mengaum dalam hati): Tidak, mustahil, putri kecilku yang imut dan setia tidak akan pernah menipu aku. Aku tidak mungkin jadi kambing hitam!\n\nMingda (terkejut): A-Ting, biar aku jelaskan dulu...\n\nCatatan:\n\n1. Anak itu bukan anaknya secara biologis; putri kecil itu tidak mengubah hatinya atau menanam padang rumput.\n\n2. Sebelum kelahiran kembali, pangeran konsort tiga tahun lebih tua dari sang putri; setelah kelahiran kembali, ia sembilan tahun lebih muda dari sang putri.\n\n3. Pangeran konsort yang tampak teguh tapi diam-diam genit VS putri kecil yang tampak dingin dan mulia, hati-hati hangat dan setia.\n\nTag isi: Cinta yang Setia, Kelahiran Kembali, Kisah Manis, Wanita yang Menyamar sebagai Pria\n\nKata kunci: Tokoh utama: Tang Zhao (Song court), Mingda ┃ Tokoh pendukung: Yang akan datang \"The Princess Royal is Everywhere\" ┃ Lainnya: Rebirth, Battlefield, gl\n\nRingkasan: Terlahir kembali di medan perang, putri kecil panik\n\nTema: Setelah melewati banyak layar, aku masih yang ada di depan mataku", "h1mA"], ["Stoples obat dan wanita dokternya", "Toples obat dan dokternya", "San Yue Chun Guang Bu Lao", 1, "43.7.125.113.144.175", "200330", 10499, 243, "#Republik Tiongkok/Kampus/Cinta Rahasia/Pertumbuhan/Cerita Manis#\n\nDi masa penuh gejolak, pada malam ketika tuan muda Chuncheng dipaksa menikahi istri barunya, kota Fengyang jatuh, dan para bandit memanfaatkan kekacauan itu untuk merebut pernikahan tersebut.\n\nChuncheng, didorong oleh gairah, mengambil pisau untuk melindungi istrinya tercinta dari kota, namun sayangnya meninggal karena luka parah. Bangun—terlahir kembali sebagai tuan muda era Republik, menyamar sebagai pria dan terus-menerus menggenggam toples obat.\n\nZhixiu pingsan karena kesedihan, membuka matanya, dan mendapati dirinya berada di era Republik. Identitasnya adalah seorang wanita muda yang jatuh dari keluarga bergengsi, terjebak di dunia militer oleh serigala.\n\nSekali istri, istri seumur hidup.\n\nChun Cheng bertemu Zhixiu untuk pertama kalinya, dan Zhixiu menghadapi situasi yang dipaksakan. Bagus. Untuk Kematian seorang pelacur.\n\nTuan Muda Chun, yang terus-menerus batuk, melangkah keluar dari antara para tokoh, wajahnya pucat, tangannya gemetar saat ia menghunus pisau panjang leluhurnya dan mencibir:\n\n\"Itu istriku, yang menikah. Kalau berani menyentuhnya, coba saja!\"\n\nKelahiran ganda ganda, sangat bertanggung jawab, penyerang lemah × sangat setia, penyembuh menerima\n\nCatatan: Sejarah alternatif, hanya dipinjam dari era Republik Tiongkok\n\nTag isi: Kasih Sayang, Film Era Republik, Kelahiran Kembali, Cerita Manis\n\nKata kunci: Tokoh utama: Chuncheng, Jisu ┃ Tokoh pendukung: Karya Selesai: [Jenderal dan Istri Manjanya] ┃ Lainnya:\n\nRingkasan: Sekali istri, istri seumur hidup", "hzuo"], ["Kelahiran Kembali Phoenix GL", 0, "Sha Ye", 0, "6.43.55.175", "170410", 5931, 66, "Di kehidupan sebelumnya, tunangannya secara pribadi memaksanya minum Anggur Beracun yang Memilukan Hati, tetapi sebelum meninggal, dia mendengar wanita itu berteriak, \"Jangan bunuh dia!\" Dua puluh tahun kekasih masa kecil tidak tahan enam tahun berkenalan. Apa sebenarnya yang dia lakukan salah?\n\nSetelah terlahir kembali, dia akhirnya mengerti bahwa kesalahan terbesarnya adalah tidak cukup cermat untuk menghakimi orang, menyerahkan semua hartanya hanya dengan mata yang memutar mata. Jika dia hidup kembali, dia akan mengambil segalanya dari pria itu, termasuk wanita yang mempertaruhkan nyawanya untuk menyelamatkannya!\n\nIni adalah kisah tunangan yang naif dan manis serta seorang ahli strategi perempuan yang pekerja keras.\n\nStrategist X naif dan manis, tapi Xipi bukan pemberontak.\n\nTag isi: Jianghu dendam, qíng You Duzhong, kelahiran kembali\n\nKata kunci: Tokoh utama: Feng Yun'er, Zhang Xiu ┃ Tokoh pendukung: Long Xiang ┃ Lainnya: Wanita menyamar sebagai pria", "6824"]];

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
const GS: number[] = [6, 0, 0, 0, 6, 6, 0, 0, 0, 6];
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
