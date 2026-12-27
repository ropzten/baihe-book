import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Membangun infrastruktur";
const SUMMARY = "Rak tag Membangun infrastruktur katalog novel GL 52shuku: 11 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Membangun infrastruktur";
const SUB = "11 novel · tag Membangun infrastruktur · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Masuk ke dunia novel", "sub": "438 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Melintasi waktu · Zaman kuno", "sub": "405 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Melintasi waktu · Yuri modern", "sub": "340 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Lintas dunia cepat", "sub": "298 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kisah gaib", "sub": "287 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Melintasi waktu · Masuk ke dunia novel", "sub": "258 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Variety show", "sub": "243 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Bertani dan membangun hidup", "sub": "218 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Terlahir kembali · Zaman kuno", "sub": "179 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Melintasi waktu · Sistem", "sub": "164 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Terlahir kembali · Dunia hiburan", "sub": "127 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Terlahir kembali · Yuri modern", "sub": "127 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "Melintasi waktu", "sub": "120 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Misteri", "sub": "117 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Siaran langsung", "sub": "105 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Kuliner", "sub": "101 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Dunia kerja", "sub": "95 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Kekasih yang setia", "sub": "87 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Identitas rahasia", "sub": "85 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Pewaris sejati dan palsu", "sub": "85 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Hubungan kontrak", "sub": "82 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Terlahir kembali · Manis dan dimanja", "sub": "75 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Terlahir kembali · Masuk ke dunia novel", "sub": "72 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Terlahir kembali", "sub": "62 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Ajang pencarian bakat", "sub": "57 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Permainan tanpa batas", "sub": "57 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Dunia persilatan", "sub": "54 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Gim daring", "sub": "45 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Nikah rahasia", "sub": "44 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Putri duyung", "sub": "39 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Intrik istana", "sub": "36 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Nikah kilat", "sub": "36 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Melintasi waktu · Kiamat dan antariksa", "sub": "35 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Vampir", "sub": "35 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Kencan daring", "sub": "34 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Terlahir kembali · Kiamat dan antariksa", "sub": "32 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Robot tempur", "sub": "27 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Siluman rubah", "sub": "27 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Kepribadian ganda", "sub": "25 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Melintasi waktu · ABO", "sub": "24 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Guru", "sub": "22 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}, {"key": "t143", "title": "Melintasi waktu · Wanita menyamar jadi pria", "sub": "22 novel", "url": "/52shuku/52shuku-tag-143/", "current": false}, {"key": "t144", "title": "Dokter", "sub": "21 novel", "url": "/52shuku/52shuku-tag-144/", "current": false}, {"key": "t145", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-145/", "current": false}, {"key": "t146", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-146/", "current": false}, {"key": "t147", "title": "Berganti jenis kelamin", "sub": "20 novel", "url": "/52shuku/52shuku-tag-147/", "current": false}, {"key": "t148", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-148/", "current": false}, {"key": "t149", "title": "Melintasi waktu · Melahirkan anak", "sub": "20 novel", "url": "/52shuku/52shuku-tag-149/", "current": false}, {"key": "t150", "title": "Esports", "sub": "19 novel", "url": "/52shuku/52shuku-tag-150/", "current": false}, {"key": "t151", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-151/", "current": false}, {"key": "t152", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-152/", "current": false}, {"key": "t153", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-153/", "current": false}, {"key": "t154", "title": "Tukar jiwa", "sub": "19 novel", "url": "/52shuku/52shuku-tag-154/", "current": false}, {"key": "t155", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-155/", "current": false}, {"key": "t156", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-156/", "current": false}, {"key": "t157", "title": "Terlahir kembali · Sistem", "sub": "18 novel", "url": "/52shuku/52shuku-tag-157/", "current": false}, {"key": "t158", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-158/", "current": false}, {"key": "t159", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-159/", "current": false}, {"key": "t160", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-160/", "current": false}, {"key": "t161", "title": "Dunia perempuan berkuasa", "sub": "16 novel", "url": "/52shuku/52shuku-tag-161/", "current": false}, {"key": "t162", "title": "Terlahir kembali · Bertani dan membangun hidup", "sub": "16 novel", "url": "/52shuku/52shuku-tag-162/", "current": false}, {"key": "t163", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-163/", "current": false}, {"key": "t164", "title": "Idola", "sub": "14 novel", "url": "/52shuku/52shuku-tag-164/", "current": false}, {"key": "t165", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-165/", "current": false}, {"key": "t166", "title": "Cthulhu", "sub": "13 novel", "url": "/52shuku/52shuku-tag-166/", "current": false}, {"key": "t167", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-167/", "current": false}, {"key": "t168", "title": "Olahraga", "sub": "13 novel", "url": "/52shuku/52shuku-tag-168/", "current": false}, {"key": "t169", "title": "Seleb internet", "sub": "13 novel", "url": "/52shuku/52shuku-tag-169/", "current": false}, {"key": "t170", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-170/", "current": false}, {"key": "t171", "title": "Dunia mode", "sub": "11 novel", "url": "/52shuku/52shuku-tag-171/", "current": false}, {"key": "t172", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-172/", "current": false}, {"key": "t173", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-173/", "current": true}, {"key": "t174", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-174/", "current": false}, {"key": "t175", "title": "Terlahir kembali · Wanita menyamar jadi pria", "sub": "10 novel", "url": "/52shuku/52shuku-tag-175/", "current": false}, {"key": "t176", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-176/", "current": false}, {"key": "t177", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-177/", "current": false}, {"key": "t178", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-178/", "current": false}, {"key": "t179", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-179/", "current": false}, {"key": "t180", "title": "Terlahir kembali · Balas dendam", "sub": "8 novel", "url": "/52shuku/52shuku-tag-180/", "current": false}, {"key": "t181", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-181/", "current": false}, {"key": "t182", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-182/", "current": false}, {"key": "t183", "title": "Pengacara", "sub": "7 novel", "url": "/52shuku/52shuku-tag-183/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Masuk ke dunia novel", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Melintasi waktu · Zaman kuno", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Melintasi waktu · Yuri modern", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Kisah gaib", "Manis dan dimanja · Lintas dunia cepat", "Melintasi waktu · Masuk ke dunia novel", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Variety show", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Bertani dan membangun hidup", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Terlahir kembali · Zaman kuno", "Tokoh tumbal", "Melintasi waktu · Sistem", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Terlahir kembali · Dunia hiburan", "Terlahir kembali · Yuri modern", "Kiamat", "Melintasi waktu", "Misteri", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Siaran langsung", "Kuliner", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Dunia kerja", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Kekasih yang setia", "Identitas rahasia", "Pemalas", "Pewaris sejati dan palsu", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Hubungan kontrak", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Terlahir kembali · Manis dan dimanja", "Yuri zaman kuno · Wanita menyamar jadi pria", "Terlahir kembali · Masuk ke dunia novel", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Terlahir kembali", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Ajang pencarian bakat", "Permainan tanpa batas", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Yuri modern · Rujuk kembali", "Dunia persilatan", "Zombie", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Gim daring", "Yuri modern · Tokoh utama uke", "Nikah rahasia", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Putri duyung", "Guru dan murid", "Intrik istana", "Licik di balik senyum", "Nikah kilat", "Yandere", "Melintasi waktu · Kiamat dan antariksa", "Vampir", "Era Republik Tiongkok", "Kencan daring", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Terlahir kembali · Kiamat dan antariksa", "Intrik kekuasaan", "Yuri modern · Sistem", "Robot tempur", "Siluman rubah", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Kepribadian ganda", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Melintasi waktu · ABO", "Metafisika", "Guru", "Manis dan dimanja · CEO keluarga kaya", "Melintasi waktu · Wanita menyamar jadi pria", "Dokter", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Berganti jenis kelamin", "Lintas anime", "Melintasi waktu · Melahirkan anak", "Esports", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Tukar jiwa", "Membaca pikiran", "Mengelola usaha", "Terlahir kembali · Sistem", "Dunia hiburan Korea", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Dunia perempuan berkuasa", "Terlahir kembali · Bertani dan membangun hidup", "Dibenci semua orang", "Idola", "Kesayangan semua orang", "Cthulhu", "Fanfiksi Impian Paviliun Merah", "Olahraga", "Seleb internet", "Sentinel dan Guide", "Dunia mode", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Lintas film Barat", "Terlahir kembali · Wanita menyamar jadi pria", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Terlahir kembali · Balas dendam", "Ujian kekaisaran", "Bangsa serangga", "Pengacara"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Pengembang real estate pertama di Xianmen", "Pengembang properti terbaik di Xianmen", "Wen Xi Lai Yi", 1, "21.24.173.6.11", "260615", 7163, 231, "Wei Mingyi bertransmigrasi, tapi kabar buruknya adalah dia berakhir di sekte tingkat rendah dengan hanya beberapa anak kucing, dibawa kembali dan dibalas dengan nyawanya karena menyelamatkan nyawanya.\n\nKabar baiknya adalah \"Simulator Taipan Properti\" yang pernah dia mainkan sebelumnya mengikuti dan menjadi kemampuan istimewanya, memungkinkannya mengamankan wilayah dan memperluas wilayah dengan menyelesaikan tugas simulator.\n\nTapi syaratnya adalah memiliki sebidang tanah sendiri terlebih dahulu.\n\nWei Mingyi berencana membawa properti sekte atas namanya, tapi keesokan harinya dia menerima kabar buruk.\n\nPemimpin sekte mulai membagi panci, wajan, dan aset sekte: \"Aku tidak punya uang untuk memperbarui urat spiritual sekte. Meski hampir habis, tidak perlu diperbarui.\" Tapi mereka tidak mampu membangun gua baru dan tanah yang diberkati, jadi sekte itu bubar, dan semua orang pergi ke jalan masing-masing. ”\n\nWei Mingyi terdiam saat melihat panci besi yang dipaksa diberikan padanya dan \"master kecantikan bisu kursi roda\" yang hampir mati.\n\nDia merasa sekte itu masih bisa menyelamatkannya!\n\nWu Chongyun yang sekarat diselamatkan oleh Pemimpin Sekte Chongyuan dan kembali ke sekte, menjadi cacat.\n\nDia meminta pemimpin sekte untuk meninggalkannya, tapi dia benar-benar menolak. Baru pada hari sekte bangkrut dan mulai inventaris, dia ditugaskan pada Wei Mingyi yang baru bergabung.\n\nWu Chongyun tidak mengenali Wei Mingyi dan berpikir dalam hati, mungkin dia akhirnya bisa menyingkirkannya.\n\nNamun Wei Mingyi tidak hanya tidak mengusirnya; malah mengambil inisiatif untuk mengambil alih kekacauan Sekte Chongyuan.\n\nTak ingin berpikir, Wu Chongyun kembali ke puncak dan terus terbaring mati, hanya untuk mendapati Wei Mingyi masih mengenalinya sebagai gurunya, selalu berlarian di sekitarnya.\n\n\"Tuan, ketuk mana pun yang ingin kau makan.\"\n\n\"Master, apakah suhu airnya pas?\" Jika Anda merasa tidak enak badan, cukup gelengkan kepala. ”\n\nWu Chongyun berbicara dengan lelah, \"Aku tidak bisu.\" ”\n\nWei Mingyi: \"......\" Apakah kelemahan itu nyata?\n\n◇ Diperbarui pukul 6 sore\n\n◇ Bukan pemeran ansambel / pada dasarnya cerita leveling dari Tokoh Utama / alur utama\n\n◇ Alam Kultivasi (masing-masing dengan tiga tingkat): Pembukaan Meridian - Pendirian Fondasi - Inti Emas - Jiwa Baru - Surga Gua\n\nTag isi:\n\nCinta Gairah, Perjalanan Waktu, Kultivasi Xianxia, Cerita Yang Menyenangkan, Infrastruktur, Curang", "15_b/bkei1"], ["Setelah tuan kecil dari gurun itu sengaja diprovokasi", "Setelah Penguasa Minor Wasteland sengaja diprovokasi", "Da Mao Zhui Yue", 0, "21.135.173.42", "260205", 19200, 196, "Seorang peneliti jenius di One Base Research Institute kebetulan memiliki adik perempuan yang tidak terlalu terampil, dan semua orang menyebutnya tidak berguna.\n\nRuan Xi mewarisi wilayah yang ditinggalkan ayahnya dan setiap hari sibuk mencari lahan untuk membersihkan lahan, mencabut gulma, dan menanam gandum.\n\nSeorang peneliti diturunkan dari wilayah konsentrasi wilayah, dan orang itu cantik.\n\nSetiap beberapa hari, dia membawa barang-barangnya—satu hari daging dan telur yang diawetkan, hari berikutnya beras dan mie. Ketika tikus merusak tanaman di wilayahnya, dia mengirim seseorang untuk mengantar seekor kucing, dan setelah hanya dua pertemuan, kucing itu masuk ke kamar dan ingin tidur di tempat tidur yang sama dengannya.\n\nRuan Xi memeluk istri yang datang padanya, menarik selimut untuk menutupi mereka berdua, berpikir: Tidak berguna ya sia-sia, dia menyelamatkannya saat itu.\n\n[Seorang lord kecil yang hanya ingin bertani X sebagai peneliti kecantikan tersembunyi]\n\nTag isi: novel pertanian, sejarah alternatif masa depan, infrastruktur, lahan kosong, reklamasi lahan\n\nTokoh utama: Ruan Ji, Ye Fengwan\n\nRingkasan: Istri yang sedang jatuh cinta, menebang tanah tandus\n\nTema: Menciptakan kehidupan yang lebih baik dengan tangan yang bekerja keras", "05_b/bkcER"], ["Terlahir kembali sebagai krill, saya menjadi dewa dengan bertani", "Terlahir kembali sebagai krill, saya menjadi legenda melalui farming", "Zhu Shi Jie Yi", 0, "173.114.42.162", "250928", 2616, 136, "#Lautan mengira aku lemah saat aku masih muda, aku telah menjadi dewa\n\nJika hidupmu bisa terlahir kembali, apa yang akan kamu pilih untuk menjadi?\n\nSebagai pekerja biasa, kehidupan biasa, hidup biasa, di malam yang paling biasa, aku terlahir kembali sebagai krill di dunia laut hanya dengan tindakan berbalik.\n\nSemua udang melayang tanpa tujuan, kecuali satu yang tetap diam dan membatu.\n\nGurgle. (Suara gelembung)\n\nTeluk, telan... (Suara gelembung)\n\nGurgle, gurgle......? (Suara gelembung)\n\nGurgle, gurgle gurgle ............? (Suara gelembung)\n\nGurgle gurgle............!!!!???? (Suara gelembung)\n\n\"Gollum, bola benang! Bagaimana aku bisa jadi udang!\"\n\nJadi apa kalau kamu jadi krill! Jiang Qiong menerima takdir baru dalam tiga menit. Saat kapal sampai di jembatan, semuanya akan berjalan dengan alami, dan desa baru akan muncul setelah gelap. Bagaimanapun, hidup selalu punya jalan keluar, bukan?\n\nAda, kan?\n\nMembangunkan pohon keterampilan! Mulailah bertani di laut!\n\nApa ini? Bola alga...! Aku akan menanamnya!\n\nApa ini? Lumba-lumba...? Aku akan naikkan!\n\nApa ini? Penyihir!? Saya suka sekali!\n\nPadahal bahkan krill bisa menjadi penguasa lautan! Jadi apa artinya episode kecil takdir? Jiang Qiong akan perlahan menapaki jalannya menjadi dewa.\n\nPanduan membaca:\n\nSebagian besar fantasi Barat, ini adalah dunia pedang dan sihir—sepenuhnya fiksi!\n\nBentuk Tokoh utama adalah krill, dan paruh pertama kemungkinan besar adalah udang\n\nKarena ini adalah cerita upgrade, tahap awal sebagian besar lemah\n\nBertani, dunia lain, infrastruktur—cerita leveling yang mudah\n\nTag isi: Novel bertani, naik level, fantasi Barat, petualangan besar, infrastruktur\n\nTokoh utama: Jiang Qiong, rahasia. Tokoh pendukung: banyak\n\nLainnya: pertanian, infrastruktur, dan laut\n\nRingkasan: Rebirth terbangun sebagai krill\n\nTema: Tidak aktif bertani, berpikir bermasalah", "28_b/bkaYY"], ["Setelah menjadi penguasa abad pertengahan", "Setelah menjadi tuan abad pertengahan", "Dong Ning Cha Shui Dong A", 0, "40.57.173.14", "250107", 3569, 252, "[ABO, Sistem + Setting Alam Semesta Alternatif Abad Pertengahan, HE Tidak Ada Aksesori]\n\nLin Fengzhi sangat sial di kehidupan sebelumnya dan menderita kanker otak. Pacarnya selama tiga tahun mengatakan dia sibuk dan tidak terlihat di mana pun.\n\nOrang tuanya mendesaknya untuk membuat surat wasiat, memintanya untuk secara sukarela memberikannya kepada saudara perempuannya. Ia kemudian memberikan warisan dan kucing kesayangannya kepada seorang teman yang tinggal bersamanya, lalu dengan tenang menghadapi kematian.\n\nSetelah meninggal, dia memperoleh sistem lord, dengan antarmuka berlabel [Populasi, Reputasi, Uang], dan di bawahnya terdapat bagian bangunan, identik dengan permainan. Sayangnya, sebelum dia bisa menjelajahinya, tubuh itu memasuki fase diferensiasi. Seorang wanita membobol kamarnya. Setelah tiga hari kekacauan dan kekacauan, dia menemukan bahwa dia telah menandai pacar saudara perempuannya, Ikala—Shirley Feng.\n\nDia dipaksa menikahinya tepat setelah tiba?\n\nMenurut alur cerita, Shirley akan menolak pernikahan itu, melarikan diri, dan tinggal bersama kekasihnya, lalu Frey secara sah mewarisi gelar itu. Namun secara tak terduga, Shirley menerimanya dengan mudah! Setelah pernikahan mereka, mereka langsung dikirim ke wilayah tersebut.\n\nFlee: Biar aku cek sumber daya wilayah, tambang tanah liat, hmm? Hilang? Begitu mandul?\n\nSistem: Inang dapat memperoleh mineral dan sumber daya lain melalui sistem perdagangan atau undian.\n\nFuli: Ada tambang besi di dekat sini, sistem, kirim seseorang untuk menggali!\n\nSistem: Tambang besi ini bukan di wilayah ibumu dan bukan milik...\n\nFlee: Milik ibuku adalah milikku, jadi apa salahnya wow? Dia memukuli aku sampai mati?\n\nSistem: ···\n\nDia menyelesaikan misi utama dengan panik—mengumpulkan bahan, membangun bengkel, menanam tanaman. Tujuan tahun pertama sederhana: memastikan semua orang di wilayah itu cukup makan.\n\nTapi hidup jauh dari damai. Ikela ingin membunuhnya, dan ibunya ingin melindungi reputasi keluarga. Jadi, apa yang terjadi? Kenapa dia harus menelan amarahnya dalam diam!\n\nFuli: Sistem, seseorang membully saya, memfitnah saya, merendahkan saya, dan merendahkan saya. Bagaimana saya harus menghadapinya?\n\nSistem: Tentu saja, ini tentang menyelesaikan misi, mengumpulkan pasukan, dan menggunakan kekuatan untuk menghancurkan lawanmu!\n\nFuli: Tidak, tidak, tidak, keluarkan 10 ton bahan peledak. Aku akan meledakkannya berkeping-keping! Ah, benar!\n\nps: Kulit gelap Tokoh utama memiliki warna kulit yang sama dengan succubus di Dungeon Rice—aku jatuh cinta pada pandangan pertama~\n\nTag isi: Palace Marquis, Sistem, Cerita Feel-Good, ABO, Pernikahan Dulu, Cinta Kemudian\n\nTokoh utama: Fu Li, Shirley ▏ Tokoh pendukung: Steven ▏ Lainnya: Sistem, ABO\n\nRingkasan: Mode permainan Lord, farming infrastruktur\n\nTema: Ketekunan dan kerja keras", "07_b/bjXcT"], ["Akhir Dunia: Mulai dari dipanggil oleh istri A yang brengsek", "Kiamat: Dimulai dari dipanggil oleh istri A", "E Shi Liu", 0, "173.14.62.66.54", "241116", 2361, 71, "Dewasa, sedikit licik, kekasih yang lebih tua, dasar kuat (Lu Zhiqiao) X kekasih muda yang pandai pan, atasan lemah (Lin Qi)\n\nLin Qi membuka matanya dan mendapati dirinya transmigrasi.\n\nDalam situasi ini, ada sistem yang bersedia bertindak sebagai kemampuan istimewa bagi para transmigrator, tapi sayangnya, Lin Qi tidak memilikinya.\n\nBaiklah! Dia bisa bertahan tanpa kode curang.\n\nLihatlah dunia luar.\n\nSaya adalah tanaman yang kasar dan kasar.\n\nApa ini? Apa itu zombie menakutkan yang terlihat seperti film zombie!!\n\n\"Jangan bicara apa-apa. Kalau kamu bergerak lagi, aku akan mengambil nyawamu!\"\n\nLin Qi tidak pernah menyangka bahwa wanita asing yang tidak masuk akal itu sebenarnya adalah pemeran utama wanita dalam novel ABO yang pernah ia baca.\n\nSeorang Omega malang yang tertipu secara emosional oleh A dan tetap bahagia berakhir dengannya.\n\n\"Namaku Lu Zhiqiao, ingat!\"\n\nLin Qi: \"......\"\n\nKamu lupa nggak? Kamu telah bertransmigrasi ke dalam buku—jika kamu lupa nama Tokoh Utama, bukankah itu murni mendekati kematian?\n\nPetunjuk Penggunaan:\n\n1. Keterampilan menulis siswa sekolah dasar\n\n2. Tokoh utama tidak bersih di satu sisi\n\n3. Perbedaan usia 8 tahun\n\nTag isi: Kiamat, Sistem, Transmigrasi, Bisnis, Infrastruktur, Mudah\n\nKata kunci: Tokoh utama: Lin Qi, Lu Zhiqiao ┃ Tokoh pendukung: lainnya ┃ Lainnya: lainnya\n\nRingkasan: Singkirkan itu, aku akan urus istrinya\n\nTema: Berjuanglah untuk saat ini dan saling menghargai", "16_b/bjVYY"], ["Putri perempuan", "Adipati Negara Perempuan", "Cun Li De Yi Zhi Hua Er", 0, "173.105.10.11", "241113", 3313, 398, "[Strong Taker / Cinta Tumbuh Seiring Waktu]\n\nYu Guiwan berasal dari kiamat, dunia yang hanya mengajarinya satu pelajaran: bertahan hidup dengan cara apa pun.\n\nJika kamu ingin menjadi lemah, kamu hanya bisa menjadi makanan bagi zombie.\n\nNanti...... Kemudian, dia bertransmigrasi.\n\nOrang-orang di dunia ini sangat lemah—mereka tidak bisa mengangkat bahu atau mengangkat tangan.\n\nYu Guiwan buru-buru pulang untuk mendukung istri yang rapuh itu.\n\n\"Jangan takut, aku sudah mengurus semuanya.\"\n\nWanita itu menangis sampai air matanya jatuh seperti bunga pir.\n\n\"Semua ini salahku karena tidak berguna. Aku sudah mengandalkanmu untuk melindungiku selama ini, dan sekarang aku bahkan tidak bisa mendisiplinkan beberapa pelayan dengan baik.\n\nJadi, Yu Guiwan menjual semua pelayan di rumah yang berani menentang tuan mereka, dan mereka yang tinggal juga dihukum.\n\nSetelah memimpin pasukan ke medan perang, wanita rapuh itu segera mengubah wajahnya, dengan dingin menatap halaman yang dipenuhi pelayan dan pelayan.\n\n\"Heh......\"\n\n[Panduan Penggunaan]\n\n*Setting alternatif dan sistem yang kacau—jangan terlalu melebih-lebihkan.\n\n* Latih pacing, keterampilan menulis, dan latih alur cerita serta romansa secara paralel......\n\n*Harap jangan masuk jika Anda menginginkan pengaturan karakter yang sempurna. *Banyak kapal samping, masuk dengan hati-hati.\n\nTag isi: Kuat Kuat, Markis Istana, Perjalanan Waktu, Infrastruktur, Drama\n\nPerspektif Tokoh utama, interaksi Yu Guiwan, Suiwang Jing, Tokoh pendukung, Liao Gu, Zhao Zhen... Tunggu\n\nRingkasan: Bos pasca-apokaliptik kembali ke desa pemula\n\nTema: Perdamaian dan kemakmuran bagi bangsa", "13_b/bjVUD"], ["Jadilah pemimpin dunia asing yang asli", "Awalnya, di era lain, ia ditakdirkan menjadi pemimpin", "Sheng Si Qi", 1, "173.128.42.11", "240403", 2412, 246, "Xie Yu bertransmigrasi dan menjadi pemimpin suku masyarakat primitif\n\n［1］\n\nPendeta tua itu mengklaim totem itu memberikan instruksi:\n\nHanya dengan membentuk pakta antara pemimpin dan pendeta berikutnya suku bisa menjadi kuat. Jadi dia membangunkan Jie Yu dan langsung membuat kontrak dengan Yunnai.\n\nRumor di suku mengatakan bahwa meskipun kepala suku dan pendeta berbagi tikar jerami, sebenarnya mereka berbagi tempat tidur yang sama tetapi bermimpi dengan cara yang berbeda.\n\nJadi beberapa orang menyarankan agar Xie Yu membuat kontrak dengan beberapa orang.\n\nNamun pada malam hari, ketika Yunnai tidur, ia mengubah posisi garis lintang ke-38, dari setengah setengah menjadi 80% Yunnai dan 20% Yunnai.\n\n*\n\nSuku itu mengira pemimpin itu tidak takut pada kesulitan dan rasa sakit, tapi sebenarnya, dia berada di depan Yun Nai...\n\nSetelah lukanya sembuh, Jie Yu berkata dengan nada menyedihkan, \"Sakit sekali.\" ”\n\nSetelah minum obat, Jie Yu bertingkah seperti anak kecil: \"Nai Nai, obat ini sangat pahit.\" ”\n\nYunnai membujuknya dan bertanya lagi, \"Apa yang harus aku lakukan?\" ”\n\n\"Andai saja ada ciuman.\"\n\nNanti, saat dia tidur: \"Aku rasa aku agak lelah...\"\n\nJadi Yunnai menciumnya.\n\n*\n\nYunnai pendiam, berbudaya, dan misterius—sedikit orang yang bisa menggerakkan emosinya. Baru ketika Jie Yu menyentuhnya berulang kali, dia menyadari hatinya sudah bergejolak dengan gejolak.\n\n\"Menyeberangi sungai panjang waktu, aku datang untukmu.\" Ini adalah pilihan dua arah kita.\n\n［2］\n\nTidak ada apa-apa di sini.\n\nOrang-orang suku jatuh sakit dan meninggal, kelaparan sampai mati, dan membeku sampai mati\n\nTidak ada rumah, tidak ada nasi, tidak ada garam—ini pada dasarnya adalah awal yang tidak ada apa-apa\n\nSejak dia datang, dia merasa tenang\n\nMereka memimpin suku mereka membangun rumah, mengobati penyakit, menenun pakaian, dan berusaha menjalani kehidupan yang cukup makmur\n\nSeiring berjalannya hari, konflik suku semakin parah, dan perang hampir pecah\n\nmenyapu enam arah, menetapkan ritual dan hukum, menguasai dunia\n\nDia akan menjadi satu-satunya raja di benua ini\n\nDan kekasih raja akan menghidupkan kembali segala sesuatu\n\n[Panduan]\n\n★ Karier adalah yang utama, dengan emosi sebagai hal kedua\n\n★ Alur cerita romantis Sinopsis tidak selalu mengikuti urutan tersebut\n\nTag isi: novel pertanian, cerita manis, pertumbuhan, infrastruktur, masyarakat primitif, reklamasi lahan\n\nKata kunci: Tokoh utama: Jie Yu, Yun Nai ┃ Tokoh pendukung: ┃ Lainnya: Novel pertanian segera hadir: \"Sepuluh Mil Keluarga\" / \"Setelah Memohon Semangkuk Air pada Janda Kecil\"\n\nRingkasan: Pada akhirnya, aku menjadi raja\n\nTema: Rajin dan berhati-hati, melampaui diri sendiri", "03_b/bjTd3"], ["Bertani dan membangun infrastruktur pada zaman dahulu merupakan saingan cinta", "Bertani dan membangun infrastruktur dengan pesaing di zaman kuno", "Da Mao Zhui Yue", 0, "173.1.42", "231224", 4564, 697, "Pacar saya selingkuh!!\n\nQiu Mengqi, marah, pergi menghadapi dua ini,\n\nTak terduga, saingannya sebenarnya adalah musuh bebuyutannya dari bertahun-tahun lalu,\n\nSelama perselisihan, ia secara tidak sengaja jatuh dari atap.\n\nKejatuhan ini membawanya ke zaman kuno. Untuk memenuhi keinginan terakhir saudaranya, dia harus menyamar sebagai pria dan bergegas ke Fengle County untuk mengambil jabatannya, menjadi hakim county termuda pada masa itu.\n\nTak terduga, seorang rival cinta juga bermigrasi ke sini. Secara takdir, sang rival menjadi istri. Dengan pengetahuan modern, keduanya membangun yurisdiksi atas wilayah, terus menyerap kekuatan sekitar, secara bertahap membangun fondasi mereka sendiri di tengah kekacauan dan menyelamatkan rakyat dari penderitaan yang parah......\n\n(ps: Cerita panjang tentang infrastruktur, garis romansa itu lambat, lambat, lambat—)\n\nTeater Kecil:\n\nPada malam hari, setelah mimpi musim gugur, aku kembali dari yamen. Rumah itu dingin dengan panci dan kompor, dan istriku sibuk dengan bisnisnya, meneliti cara meningkatkan hasil gandum dan membuat rakyat lebih sehat serta tembok kota lebih kuat. Dia sangat tidak senang dan bergumam, \"Kenapa aku harus mengorbankan waktuku untuk mereka!\"\n\nUntuk mengusir ancaman eksternal, harus memastikan stabilitas internal terlebih dahulu. Su Yun segera meletakkan proyek penelitiannya dan memasang ekspresi memuji: \"Bukankah kamu selalu pulang setelah makan?\"\n\nQiu Mengqi mendengus dan membalikkan badan,\n\nSu Yun langsung mengerti maksudnya, membuka pakaian dan berbaring: Camilan larut malam sudah siap, ayo makan.", "24_b/bjR5g"], ["Pakailah akun pemain yang tidak berguna untuk membangun infrastruktur", "Transmigrasi ke akun pemain yang tidak berguna untuk membangun infrastruktur", "Mao Bu Yu", 1, "34.173.63", "231115", 4070, 152, "Seorang perencana properti yang menganggur dan patah hati secara tidak sengaja berpindah ke dunia lain dan menjadi pengemis kecil bernama Xu Wan. Secara kebetulan, ia menjadi seorang pendongeng untuk mencari nafkah dan mendapatkan penggemar setia—Su Yujin, putri sulung keluarga Su.\n\nSetelah 'Dream of the Red Chamber' berakhir—\n\nNona Su: Wuwuwu, Kakak Lin sudah meninggal, Kakak Bao akan merindukannya!\n\nKisah \"Pedang Langit dan Pedang Naga\" berakhir—\n\nNona Su: Wuwuwu, Minmin, apakah kalian tidak akan pernah memaafkan Zhiruo lagi?\n\nXu Wan: CP jenis apa yang kamu kirim???\n\nAwalnya seorang pekerja kantoran tingkat tinggi, Xu Wan menolak menjadi biasa-biasa saja. Dengan bantuan penggemar setianya, Su Yujin, dia masuk ke keluarga kaya Su dan menjadi seorang pendongeng cerita. Dia kemudian memuji sang master tua untuk berinvestasi, membantunya memulai bisnis properti di dunia kuno ini di dunia kuno yang luar biasa ini. Keahliannya akhirnya menemukan tempat untuk bersinar, dan pengemis kecil itu berubah menjadi taipan properti di zaman kuno.\n\nSiapa yang tidak suka wanita dewasa yang berorientasi karier?\n\nProyek permintaan kaku pertama yang direncanakan Xu Wan meluncurkan—\n\nSu Yujin: Aku akan beli dua set untuk menyimpan bunga dan tanaman.\n\nProyek hunian mewah kedua yang direncanakan oleh Xu Wan diluncurkan—\n\nSu Yujin: Aku akan beli tiga set untuk memelihara kucing dan anjing.\n\nPutri Lurus Xu Wan: Terjatuh (Patah) oleh Uang Wanita Peringkat Tertinggi\n\nDia selalu mengira dia telah memanfaatkan gadis muda itu, tapi dia tidak tahu bahwa dialah yang ada di tangannya—pemburu sejati sering muncul sebagai mangsa!!\n\nSeorang wanita dewasa di luar tapi lembut di dalam, pengemis palsu dan bos sejati× tampaknya putri bodoh dari tuan tanah tapi sebenarnya rubah kecil yang memanipulasi hati orang lain\n\n————", "b/bjQYL"], ["Jadilah pemimpin suku primitif [Infrastruktur]", "Menjadi pemimpin dalam suku primitif [infrastruktur]", "Da Mao Zhui Yue", 0, "173.42.11", "230205", 5305, 420, "Sangyu bepergian ke masyarakat primitif,\n\nBegitu dia membuka matanya, dia diserang oleh monster berwajah jelek,\n\nDi saat krisis, seorang pria liar kecil menyelamatkan nyawanya,\n\nTidak menemukan jalan utama, dia hanya bisa mengikuti pria liar kecil itu ke suku mereka,\n\nNamun, suku tersebut diserang, dan pemimpinnya tewas dalam pertempuran.\n\nPara pemuda dibawa pergi, menyisakan hanya sekelompok orang tua, lemah, wanita, dan anak-anak yang menunggu untuk meninggal.\n\nKarena tidak ada tempat untuk pergi, Sangyu mengumpulkan sisa tiga puluh atau empat puluh orang untuk membentuk suku baru sebagai balas budi kepada pria liar kecil itu.\n\nDia mencoba segala cara, mengajarkan suku untuk merebut kembali tanah dan bertani, memelihara unggas, memancing, membuat tembikar, dan membangun rumah;\n\nTetapkan hukum, ajarkan suku-suku literasi, pelajari etiket, dan perhatikan kebersihan;\n\nPada saat yang sama, mereka menggali parit dan membangun tembok untuk menahan invasi dari suku lain;\n\nAneksasi populasi dan ekspansi eksternal yang berkelanjutan menjadi era suku pertama pada era primitif.\n\nPria liar kecil dari masa lalu perlahan tumbuh, berkembang menjadi wanita cantik yang tinggi dan menawan,\n\nGadis muda itu liar tapi cantik dan patuh, dengan kekuatan tempur yang meledak-ledak.\n\nDia mengikuti Sangyu untuk menjaga suku dan bertempur melintasi negeri, mengalahkan bandit dan anggota suku lain dengan kemenangan telak.\n\nJika ada yang berani menginginkan tuannya, mereka akan dipukuli sampai giginya berantakan di mana-mana.\n\nTag isi: Perjalanan waktu, cerita bertani, makanan, infrastruktur\n\nKata kunci: Tokoh utama: murbei dan elm, bulu ┃ Tokoh pendukung: Ya, Miao, Zhuang, Gao ┃ Lainnya:\n\nRingkasan: Bangun suku terkuat\n\nTema: Menyiram bunga kebahagiaan dengan kerja keras", "b/bjNzR"], ["Akademisi chaebol adalah teman sekamar", "Siswa terbaik chaebol adalah teman sekamarnya", "Xin Wen", 1, "173.4", "220301", 828, 120, "Ilmuwan jenius terkenal dunia itu ternyata adalah seorang adipati chaebol, yang, memenuhi keinginan terakhir ibunya dan instruksi pamannya, memutuskan untuk kembali ke negara asalnya untuk mendedikasikan diri.\n\nTak terduga, tokoh besar yang baru saja kembali ke Tiongkok dan berencana untuk menjaga profil rendah itu langsung menimbulkan kehebohan besar begitu masuk universitas, langsung menjadi sensasi di seluruh sekolah.\n\nPoin utamanya, pelakunya sebenarnya adalah teman sekamarnya yang kurang berprestasi,\n\nAwalnya, bos berencana fokus pada riset nasional dan infrastruktur, tetapi secara tidak sengaja menemukan bakat teman sekamarnya yang kurang berprestasi,\n\nJadi dia memutuskan untuk melatih siswa yang kurang berprestasi menjadi orang besar, tapi yang kurang berprestasi menganggap siswa besar itu adalah penyimpang,\n\nDia tidak hanya menolak kebaikan bos, tapi dia bahkan curiga bosnya menyukai keindahan kampus mereka dan memaksanya.\n\nUntuk menghentikan perilaku aneh sang bos, sang pemuda yang kurang berprestasi memutuskan untuk mengorbankan dirinya kepada harimau, hanya untuk menyadari bahwa semuanya adalah kesalahan.\n\nKuncinya, dia secara tidak sengaja menemukan bahwa tokoh besar itu sebenarnya memiliki beberapa lapisan identitas—benar-benar mengesankan!\n\nLebih menakutkan lagi, dia tiba-tiba sadar mungkin dia mungkin secara tidak sengaja menyinggung si tokoh besar,\n\nApakah masih terlambat untuk kabur sekarang?\n\nTapi anehnya, si besar bilang dia bisa menikahimu kembali dengan 100 juta?\n\nSaya terlihat benar-benar bingung???\n\n[Catatan: Kisah manis tentang dua tokoh besar yang saling membenci dan saling mencintai, saling mendukung, jatuh cinta, dan sekaligus mendedikasikan diri pada negara.] Update harian, mungkin sekitar jam 11 malam! 】\n\nTag isi: Keluarga Kaya, Perang Cinta, Cerita Manis, Kampus\n\nKata kunci: Tokoh utama: Zhang Yici, Ji Siye ┃ Tokoh pendukung: Nan Xinxin, Zhou Shaling, Wen Lanyu ┃ Lainnya: Keluarga kaya, kampus, GL, komedi\n\nRingkasan: Apa yang harus dilakukan jika Anda jatuh cinta pada chaebol jenius dan siswa terbaik?\n\nTema: Bakat juga membutuhkan ketekunan dan kerja keras untuk berhasil", "b/h7BW"]];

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
const GS: number[] = [2, 5, 2, 4, 4, 5, 2, 0, 6, 6, 1];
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
