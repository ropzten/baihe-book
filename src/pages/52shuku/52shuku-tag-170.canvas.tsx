import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Terlahir kembali · Bertani dan membangun hidup";
const SUMMARY = "Rak tag Terlahir kembali · Bertani dan membangun hidup katalog novel GL 52shuku: 12 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Terlahir kembali · Bertani dan membangun hidup";
const SUB = "12 novel · tag Terlahir kembali · Bertani dan membangun hidup · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Masuk ke dunia novel", "sub": "450 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Melintasi waktu · Zaman kuno", "sub": "422 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Melintasi waktu · Yuri modern", "sub": "388 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "381 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Lintas dunia cepat", "sub": "296 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kisah gaib", "sub": "287 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "267 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Melintasi waktu · Masuk ke dunia novel", "sub": "255 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Sistem · Lintas dunia cepat", "sub": "234 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Variety show", "sub": "208 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Yuri modern · Masuk ke dunia novel", "sub": "202 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Terlahir kembali · Zaman kuno", "sub": "175 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Melintasi waktu · Sistem", "sub": "170 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Melintasi waktu", "sub": "152 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Terlahir kembali · Dunia hiburan", "sub": "131 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Terlahir kembali · Yuri modern", "sub": "131 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "Misteri", "sub": "117 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Masuk ke dunia novel · Sistem", "sub": "105 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Siaran langsung", "sub": "105 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Dunia kerja", "sub": "95 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Bertani dan membangun hidup", "sub": "94 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "93 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Kekasih yang setia", "sub": "87 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Identitas rahasia", "sub": "85 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Pewaris sejati dan palsu", "sub": "85 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Hubungan kontrak", "sub": "82 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Terlahir kembali", "sub": "81 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Terlahir kembali · Manis dan dimanja", "sub": "66 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Terlahir kembali · Masuk ke dunia novel", "sub": "66 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "58 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Kuliner", "sub": "58 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Ajang pencarian bakat", "sub": "57 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Permainan tanpa batas", "sub": "57 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Dunia persilatan", "sub": "54 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Gim daring", "sub": "45 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Nikah rahasia", "sub": "44 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Dari zaman kuno ke masa kini", "sub": "42 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Keduanya terlahir kembali", "sub": "41 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Putri duyung", "sub": "39 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Intrik istana", "sub": "36 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Melintasi waktu · Kiamat dan antariksa", "sub": "36 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Nikah kilat", "sub": "36 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Vampir", "sub": "35 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Kencan daring", "sub": "34 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Terlahir kembali · Kiamat dan antariksa", "sub": "31 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Melintasi waktu · ABO", "sub": "27 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Robot tempur", "sub": "27 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Siluman rubah", "sub": "27 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Kepribadian ganda", "sub": "25 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Melintasi waktu · Wanita menyamar jadi pria", "sub": "23 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Guru", "sub": "22 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}, {"key": "t143", "title": "Dokter", "sub": "21 novel", "url": "/52shuku/52shuku-tag-143/", "current": false}, {"key": "t144", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-144/", "current": false}, {"key": "t145", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-145/", "current": false}, {"key": "t146", "title": "Berganti jenis kelamin", "sub": "20 novel", "url": "/52shuku/52shuku-tag-146/", "current": false}, {"key": "t147", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-147/", "current": false}, {"key": "t148", "title": "Melintasi waktu · Melahirkan anak", "sub": "20 novel", "url": "/52shuku/52shuku-tag-148/", "current": false}, {"key": "t149", "title": "Esports", "sub": "19 novel", "url": "/52shuku/52shuku-tag-149/", "current": false}, {"key": "t150", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-150/", "current": false}, {"key": "t151", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-151/", "current": false}, {"key": "t152", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-152/", "current": false}, {"key": "t153", "title": "Tukar jiwa", "sub": "19 novel", "url": "/52shuku/52shuku-tag-153/", "current": false}, {"key": "t154", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-154/", "current": false}, {"key": "t155", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-155/", "current": false}, {"key": "t156", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-156/", "current": false}, {"key": "t157", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-157/", "current": false}, {"key": "t158", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-158/", "current": false}, {"key": "t159", "title": "Dunia perempuan berkuasa", "sub": "16 novel", "url": "/52shuku/52shuku-tag-159/", "current": false}, {"key": "t160", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-160/", "current": false}, {"key": "t161", "title": "Terlahir kembali · Sistem", "sub": "15 novel", "url": "/52shuku/52shuku-tag-161/", "current": false}, {"key": "t162", "title": "Idola", "sub": "14 novel", "url": "/52shuku/52shuku-tag-162/", "current": false}, {"key": "t163", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-163/", "current": false}, {"key": "t164", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "14 novel", "url": "/52shuku/52shuku-tag-164/", "current": false}, {"key": "t165", "title": "Cthulhu", "sub": "13 novel", "url": "/52shuku/52shuku-tag-165/", "current": false}, {"key": "t166", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-166/", "current": false}, {"key": "t167", "title": "Olahraga", "sub": "13 novel", "url": "/52shuku/52shuku-tag-167/", "current": false}, {"key": "t168", "title": "Seleb internet", "sub": "13 novel", "url": "/52shuku/52shuku-tag-168/", "current": false}, {"key": "t169", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-169/", "current": false}, {"key": "t170", "title": "Terlahir kembali · Bertani dan membangun hidup", "sub": "12 novel", "url": "/52shuku/52shuku-tag-170/", "current": true}, {"key": "t171", "title": "Terlahir kembali · Wanita menyamar jadi pria", "sub": "12 novel", "url": "/52shuku/52shuku-tag-171/", "current": false}, {"key": "t172", "title": "Dunia mode", "sub": "11 novel", "url": "/52shuku/52shuku-tag-172/", "current": false}, {"key": "t173", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-173/", "current": false}, {"key": "t174", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-174/", "current": false}, {"key": "t175", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-175/", "current": false}, {"key": "t176", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-176/", "current": false}, {"key": "t177", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-177/", "current": false}, {"key": "t178", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-178/", "current": false}, {"key": "t179", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-179/", "current": false}, {"key": "t180", "title": "Terlahir kembali · Balas dendam", "sub": "8 novel", "url": "/52shuku/52shuku-tag-180/", "current": false}, {"key": "t181", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-181/", "current": false}, {"key": "t182", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-182/", "current": false}, {"key": "t183", "title": "Pengacara", "sub": "7 novel", "url": "/52shuku/52shuku-tag-183/", "current": false}];
const TAGS: string[] = ["Masuk ke dunia novel", "Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Melintasi waktu · Zaman kuno", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Sistem", "Melintasi waktu · Yuri modern", "Manis dan dimanja · Masuk ke dunia novel", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Kisah gaib", "Manis dan dimanja · Lintas dunia cepat", "Melintasi waktu · Masuk ke dunia novel", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Tokoh pendukung wanita", "Sistem · Lintas dunia cepat", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Variety show", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Yuri modern · Masuk ke dunia novel", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Terlahir kembali · Zaman kuno", "Melintasi waktu · Sistem", "Tokoh tumbal", "Teman masa kecil", "Melintasi waktu", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Terlahir kembali · Dunia hiburan", "Terlahir kembali · Yuri modern", "Penggoda", "Disukai semua orang", "Kiamat", "Misteri", "Fanfiksi Harry Potter", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Masuk ke dunia novel · Sistem", "Siaran langsung", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Dunia hiburan · Rujuk kembali", "Dunia kerja", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "Bertani dan membangun hidup", "CEO dominan", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Kekasih yang setia", "Identitas rahasia", "Pemalas", "Pewaris sejati dan palsu", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Hubungan kontrak", "Antariksa", "Terlahir kembali", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Terlahir kembali · Manis dan dimanja", "Terlahir kembali · Masuk ke dunia novel", "Kehilangan ingatan", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Cinta pada satu orang · Masuk ke dunia novel", "Kuliner", "Ajang pencarian bakat", "Permainan tanpa batas", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Yuri modern · Rujuk kembali", "Dunia persilatan", "Zombie", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Gim daring", "Yuri modern · Tokoh utama uke", "Nikah rahasia", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Dari zaman kuno ke masa kini", "Fantasi Barat", "Keduanya terlahir kembali", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Putri duyung", "Guru dan murid", "Intrik istana", "Licik di balik senyum", "Melintasi waktu · Kiamat dan antariksa", "Nikah kilat", "Yandere", "Vampir", "Era Republik Tiongkok", "Kencan daring", "Kultivasi", "Terlahir kembali · Kiamat dan antariksa", "Intrik kekuasaan", "Yuri modern · Sistem", "Melintasi waktu · ABO", "Robot tempur", "Siluman rubah", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Kepribadian ganda", "Manis dan dimanja · Sistem", "Melintasi waktu · Wanita menyamar jadi pria", "Metafisika", "Guru", "Manis dan dimanja · CEO keluarga kaya", "Dokter", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Berganti jenis kelamin", "Lintas anime", "Melintasi waktu · Melahirkan anak", "Esports", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Tukar jiwa", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Dunia perempuan berkuasa", "Dibenci semua orang", "Terlahir kembali · Sistem", "Idola", "Kesayangan semua orang", "Manis dan dimanja · Bertani dan membangun hidup", "Cthulhu", "Fanfiksi Impian Paviliun Merah", "Olahraga", "Seleb internet", "Sentinel dan Guide", "Terlahir kembali · Bertani dan membangun hidup", "Terlahir kembali · Wanita menyamar jadi pria", "Dunia mode", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Terlahir kembali · Balas dendam", "Ujian kekaisaran", "Bangsa serangga", "Pengacara"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Berburu untuk menghasilkan banyak uang dan membesarkan seorang istri", "Berburu untuk menjadi kaya dan membesarkan istri", "Sui Yi An Ran", 1, "41.74.170.9", "260306", 22804, 137, "Lima belas tahun setelah kiamat, Xu Jing kehabisan sumber daya dan secara tidak sengaja bertemu dengan Raja Zombie. Setelah pertempuran sengit, dia membuka matanya lagi, dan segalanya berubah\n\nDia terlahir kembali sebagai pemburu yang terbeban utang dengan istri, rumah, dan tanah\n\nIstri mudanya acuh tak acuh kepadanya, bahkan jauh dan takut\n\nRumah itu sudah rusak, hanya beberapa kamar adobe yang nyaris tak cukup untuk tinggal\n\nBeberapa hektar lahan pertanian miskin hampir tidak cukup untuk dimakan, dan hidup terasa suram dan pahit\n\nPerut Xu Jing kosong, matanya bersinar hijau karena lapar saat dia menatap pegunungan subur di kejauhan\n\nHidup di luar gunung tanpa ragu, dia mengambil busur berburu, hanya untuk menemukan kemampuan tanamannya juga muncul\n\nXu Jing sangat gembira, menangkap burung pegar, kelinci liar, kambing, babi hutan, dan rusa liar...... Di rumah, biarkan istri Anda memasak makanan lezat dan pamer di mulut Anda\n\nDia mengandalkan kekuatan tanamannya, berburu, membuat anggur, terlibat dalam peternakan, memperluas lahan pertaniannya, membeli tanah dan membangun rumah, serta bertransformasi menjadi pemilik tanah besar......\n\nSong Yu dijebak dan akhirnya menikah dengan pemburu miskin yang memiliki anak yatim piatu yang menjadi duda\n\nSuami nominalnya adalah orang yang murung, selalu melirik orang dengan pandangan jahat seperti hantu. Song Yu teringat rumor desa dan merasa merinding, tapi suatu hari suaminya tiba-tiba berubah\n\nIa menjadi cerewet dan ceria, bahkan berani berburu jauh di pegunungan\n\nDia pikir dia hanya ingin bertahan, tapi tanpa sadar, hatinya semakin dekat\n\nSampai Song Yu menemukan rahasia \"suaminya\"\n\nXu Jing tidak keberatan ketika istrinya mengetahui identitasnya: seorang wanita hanya memengaruhi seberapa cepat dia tumbuh lebih kuat!\n\nDia menghormati pilihannya: \"Tidak apa-apa, aku tidak akan mengikatmu. Setelah kamu menemukan orang yang tepat, kita akan bercerai.\" ”\n\nKetika Song Yu dikejar,\n\nXu Jing merasa sangat tajam, berharap bisa memukuli pelamarnya sampai mati. Dia mengakui pernah agak sombong sebelumnya: \"Aku menarik kembali kata-kata bodohku sebelumnya. Kamu istriku, jangan pikirkan orang lain!\" ”\n\nBibir Song Yu bengkak dan merah karena bullying, pipinya berwarna merah muda, dan matanya berbentuk aprikotnya berkaca-kaca.\n\nSeorang pemburu yang ceria dan cerewet x istri kecil yang lembut dan tangguh\n\nps: Sejarah alternatif kuno, penyamaran perempuan sebagai laki-laki. Tokoh utama perempuan dalam cerita menggunakan \"dia\" untuk segalanya, tapi kemudian dia akan kembali menyamar sebagai perempuan\n\nAwalnya, dia berpakaian sebagai pria karena masyarakat patriarkal zaman kuno. Ketika dia menyukai seseorang, dia sudah jujur, dan perasaannya sepenuhnya terbentuk antara wanita dan identitas perempuan mereka\n\nTag isi: melintasi waktu, cerita bertani, kekuatan supernatural, berdandan wanita, potongan kehidupan, kerabat tingkat atas\n\nTokoh utama: Xu Jing, Song Yu\n\nRingkasan: Pada zaman kuno, ia meraih kekayaan dengan berburu\n\nTema: Lindungi lingkungan, cintai diri sendiri dengan sungguh-sungguh, dan hindari konflik internal", "06_b/bkdaq"], ["Setelah terlahir kembali, istri saya datang ke rumah saya", "Setelah terlahir kembali, istrinya datang mengetuk", "Wu Shan Yin Xue", 0, "20.34.74.22.170", "260302", 3645, 143, "[Tsundere dan pewaris yang dominan yang keras di luar tapi berhati lembut, cepat kehilangan kesabaran, dan mudah dibujuk × seorang petani kecil yang licik tapi lambat bereaksi dan hanya tahu cara bertani]\n\n* Peringatan lampu tinggi baris depan\n\n[Semua perempuan tapi ABO, tanpa aksesori, keduanya bersih, anak-anak, akhir bahagia]\n\n[Latar asli seperti gunung, cerita manis tanpa pikiran, jangan tekankan logikanya]\n\nFeng Ting terlahir kembali berulang kali.\n\nTerlahir kembali dengan kepercayaan diri\n\nTerlahir dua kali, penuh semangat juang\n\nTerlahir kembali tiga kali, dia terus maju\n\n……\n\nTerlahir sembilan kali, pemalas tergeletak rata\n\nSekeras apapun dia mencoba, saat dia terlahir kembali delapan kali, dia akan mati di ulang tahunnya yang kedua puluh lima setiap kali.\n\nDidorong ke air untuk tenggelam, ditembak mati oleh tentara pemberontak, diracuni oleh saudara perempuan dekatnya, setelah mengalami berbagai kematian serta kehangatan dan dinginnya hubungan manusia, Feng Ting memutuskan untuk berhenti bertarung dan mati dengan damai.\n\nTapi hidup ini berbeda. Seorang petani Xiao Yuanjun datang melamar dengan memegang jepit rambut tua, mengatakan bahwa bertahun-tahun lalu, nenek Feng Ting telah berjanji untuk membuat pernikahan.\n\nItu adalah jasa yang menyelamatkan nyawa, jadi gadis muda yang dimanjakan itu kembali ke desa untuk bertani bersama Xiao Yuanjun.\n\nFeng Ting berpikir dalam hati bahwa dia akhirnya melihat pedesaan dalam delapan kehidupan. Semakin lama dia hidup, semakin bosan dia, jadi dia terus mencoba cara baru untuk bunuh diri setiap hari.\n\nTapi Yuan Jun kecil itu aneh—diam tapi tampaknya sadar akan setiap pikirannya, selalu menyelamatkan Feng Ting tepat waktu.\n\nPada hari keseratus perilaku merusak diri Feng Ting, dia hamil!\n\nYa ampun, ini bukan ide bagus untuk mencari kematian lagi. Jika berhasil, itu berarti dua nyawa hilang.\n\nFeng Ting, yang hampir menerima nasibnya, berencana belajar keterampilan untuk membantu menghidupi keluarga dan membesarkan anak, tetapi menemukan bahwa Yuan Jun mudanya telah menjadi raja tingkat atas dengan berbagai nama keluarga.\n\nDan dia sendiri merayakan ulang tahunnya yang kedua puluh lima dengan selamat.\n\nAkhirnya, dia menyadari bahwa bekerja sebagai karier tidak berguna; lebih baik bekerja membesarkan anak.", "02_b/bkcVo"], ["Gadis Petani dan Algojo [terlahir kembali]", "Gadis Petani dan Algojo [Terlahir kembali]", "Da Mao Zhui Yue", 1, "74.170", "251208", 3978, 221, "Di kehidupan sebelumnya, malam sebelum Lin Shuang dikirim membawa keberuntungan,\n\nSeorang algojo wanita yang bekerja di yamen di desa yang sama membuka jendelanya dan bertanya apakah dia membutuhkan bantuan.\n\nDia menolak, dan pada akhirnya, kedua kakinya dipotong dan dikubur hidup-hidup.\n\nDi kehidupan ini, ketika Jiang Huaizhen berdiri di jendela dan bertanya, \"Apakah kau ingin ikut denganku?\" ”\n\nDia mengangguk tanpa ragu.\n\nDua wanita yang ditolak oleh masyarakat kembali ke lembah untuk menjalani hidup mereka,\n\nLin Shuang mengandalkan kenangan dari kehidupan sebelumnya untuk mengumpulkan herbal dan menjual kue saus, sibuk mencari uang untuk menghidupi keluarganya,\n\nAlgojo yang bangga dan dingin itu juga sibuk, menenun keranjang bambu untuk mengasap daging olahan dan sibuk berlari-lari.\n\nMembangun kang yang hangat, membangun rumah baru, dari rasa lapar hingga menikmati makanan lezat,\n\nMelihat mereka menjalani kehidupan makmur, bibinya yang pernah memaksanya membawa keberuntungan menangis dan rewel di halaman: \"Kenapa si pembuat masalah ini hidup begitu baik?\" ”\n\n……\n\nLin Shuang: \"Saat kau menyelamatkanku dulu, apakah karena kau menyukaiku?\" ”\n\nJiang Huaizhen membantah: \"Nenekku bilang mengambil pekerjaan ini akan merusak kebajikanku, jadi setiap kali aku memotong kepala, aku menyelamatkan orang lain......\"\n\nLin Shuang: \"Baiklah, kurasa begitu.\" ”\n\nKetika waktunya tiba, setiap malam adalah malam musim semi.\n\nSetiap pagi, pinggang Lin Shuang seolah akan hancur: \"Kita seharusnya hanya menyelamatkan orang, bukan?\" ”\n\n[Catatan: Di sini, algojo merujuk pada pejabat di kantor pemerintah kuno yang secara khusus melaksanakan hukuman mati. 】\n\nTag isi: Kehidupan Rakyat Biasa, Novel Bertani, Terlahir kembali, Makanan, Irisan\n\nTokoh utama: Lin Shuang, Jiang Huaizhen\n\nRingkasan: Terlahir kembali dan menjalani hidup tanpa malu bersama algojo wanita\n\nTema: Menciptakan kehidupan bahagia dengan tangan yang bekerja keras", "08_b/bkbUg"], ["Terlahir kembali sebagai krill, saya menjadi dewa dengan bertani", "Terlahir kembali sebagai krill, saya menjadi legenda melalui farming", "Zhu Shi Jie Yi", 0, "174.114.74.170", "250928", 2616, 136, "#Lautan mengira aku lemah saat aku masih muda, aku telah menjadi dewa\n\nJika hidupmu bisa terlahir kembali, apa yang akan kamu pilih untuk menjadi?\n\nSebagai pekerja biasa, kehidupan biasa, hidup biasa, di malam yang paling biasa, aku terlahir kembali sebagai krill di dunia laut hanya dengan tindakan berbalik.\n\nSemua udang melayang tanpa tujuan, kecuali satu yang tetap diam dan membatu.\n\nGurgle. (Suara gelembung)\n\nTeluk, telan... (Suara gelembung)\n\nGurgle, gurgle......? (Suara gelembung)\n\nGurgle, gurgle gurgle ............? (Suara gelembung)\n\nGurgle gurgle............!!!!???? (Suara gelembung)\n\n\"Gollum, bola benang! Bagaimana aku bisa jadi udang!\"\n\nJadi apa kalau kamu jadi krill! Jiang Qiong menerima takdir baru dalam tiga menit. Saat kapal sampai di jembatan, semuanya akan berjalan dengan alami, dan desa baru akan muncul setelah gelap. Bagaimanapun, hidup selalu punya jalan keluar, bukan?\n\nAda, kan?\n\nMembangunkan pohon keterampilan! Mulailah bertani di laut!\n\nApa ini? Bola alga...! Aku akan menanamnya!\n\nApa ini? Lumba-lumba...? Aku akan naikkan!\n\nApa ini? Penyihir!? Saya suka sekali!\n\nPadahal bahkan krill bisa menjadi penguasa lautan! Jadi apa artinya episode kecil takdir? Jiang Qiong akan perlahan menapaki jalannya menjadi dewa.\n\nPanduan membaca:\n\nSebagian besar fantasi Barat, ini adalah dunia pedang dan sihir—sepenuhnya fiksi!\n\nBentuk Tokoh utama adalah krill, dan paruh pertama kemungkinan besar adalah udang\n\nKarena ini adalah cerita upgrade, tahap awal sebagian besar lemah\n\nBertani, dunia lain, infrastruktur—cerita leveling yang mudah\n\nTag isi: Novel bertani, naik level, fantasi Barat, petualangan besar, infrastruktur\n\nTokoh utama: Jiang Qiong, rahasia. Tokoh pendukung: banyak\n\nLainnya: pertanian, infrastruktur, dan laut\n\nRingkasan: Rebirth terbangun sebagai krill\n\nTema: Tidak aktif bertani, berpikir bermasalah", "28_b/bkaYY"], ["Peternakan Ratu Film Reborn Online", "Terlahir kembali sebagai ratu film, bertani online", "Kong Ye Wu Yuan", 0, "164.74.13.170", "230624", 2450, 121, "Pada malam saat ia memenangkan ratu film, Li Leyi meninggal dunia, terlahir kembali di era miskin, terpencil, pegunungan, dan membakar mata, di era non-arus utama.\n\nKarena tidak punya uang, dia harus memberi makan ayam, menanam sayuran, dan memasak api hanya untuk bertahan hidup. Namun dia telah mengikat sebuah sistem dan bersikeras menunjukkan bahwa ini memerlukan uang dan satu itu memerlukan uang.\n\nDia jelas lebih menyukai masa-masa lamanya yang indah, tapi dia hanya memiliki rumah kecil yang kumuh dan beberapa hektar tanah—bagaimana dia bisa kaya?! Dia hanya bisa mengandalkan kemampuan dan pengetahuan aktingnya untuk memaksimalkan semua manfaat.\n\nUntuk menghindari mengambil jalan memutar dan menjadi wanita kaya lagi, dia menggunakan identitas Li Leyi untuk mendekati satu-satunya putri kepala desa, bersedia memuji dan mencari jasa. Namun, dia tidak menyangka bahwa saat berperan orang lain, dia akan menjadi yang pertama jatuh cinta pada dirinya sendiri......\n\nLi Leyi: Mengaku itu mustahil; dia cuma alat!\n\nGan Xinyu tersenyum tipis: \"Kamu terus berakting?\"\n\nBaik di dunia nyata maupun di game, kedua rasa cemburu itu dibutuhkan, dan jelas dia masih keras kepala. Sepertinya ciuman akan membuatnya lembut.\n\nCP: Serakah dan sombong, selalu bertingkah seperti ratu film x dingin di luar tapi pendiam tapi di dalam adalah bos desa\n\n※ Tidak ada karakter sempurna dalam cerita ini; kepribadian menentukan apa yang dikatakan dan dilakukan. Jika Anda tidak menyukainya, mohon jangan ganggu.\n\n※ Kisah cinta pedesaan yang berlatar era non-arus utama, mohon dekati dengan sedikit dorongan~\n\nTag isi: Novel bertani, terlahir kembali, sistem, cerita manis\n\nKata kunci: Tokoh utama: Li Leyi, Gan Xinyu ┃ Tokoh pendukung: penduduk desa, hidangan desa, pohon desa, anjing desa, dll., tampil dengan penuh semangat┃Lainnya:\n\nRingkasan: Aku diam-diam mengamati kamu berakting\n\nTema: Keluar dari kemiskinan dengan kerja keras, sekaligus meningkatkan standar hidup dan nilai-nilai humanistik orang-orang di sekitar kita.", "b/bjPtP"], ["Petani perempuan dan gadis kecil", "Petani perempuan dan anak kesayangan", "Hong Shao Ji Yu", 0, "49.170.74", "230624", 3199, 244, "CP: Lembut dan polos Liu Leiyu VS Sweet Pepper yang memanjakan Ayao.\n\nSebuah buku kue pertanian manis.\n\nKisah Liu Leiyu, yang tidak pernah berani mengungkapkan perasaan kepada kekasihnya di kehidupan sebelumnya, bereinkarnasi dan menikahi istrinya berkat ruang dan kemampuan istimewanya.\n\nKolom: Bola Ikan\n\nTag isi: Ruang portabel, cerita bertani, terlahir kembali, cerita manis\n\nKata kunci: Tokoh utama: Liu Leiyu, Chen Yao ┃ Tokoh pendukung: Novel penerus \"Pencuri yang Mencuri Hatiku\" adalah akhir yang bahagia, harap pra-buku, mulai di akhir bulan ┃ Lainnya:", "b/bjPtN"], ["Kasim itu mempunyai istri GL", "Kasim itu punya istri, GL", "Qi Yue An", 1, "48.74.170", "220215", 2790, 115, "Bai Zhi adalah kasim, kasim palsu.\n\nDalam kehidupan sebelumnya, sang permaisuri memberikan putri yang gugur sebagai istrinya, namun putra mahkota tewas ketika ia menyerangnya.\n\nDengan demikian, seorang kasim palsu dan seorang putri yang gugur akhirnya menemui nasib pemenggalan dan pertunjukan di depan umum, menjalani hidup yang tertindas sekaligus lucu.\n\nSaat ia membuka matanya lagi, Bai Zhi terlahir kembali setahun lalu, ketika putri yang cantik namun tragis yang gugur itu baru saja diikat dan dilempar ke tempat tidurnya.\n\nKali ini, dia hanya ingin menyelamatkan nyawanya, tapi dihentikan sebelum pergi.\n\nPutri yang jatuh, matanya merah, menggenggam lengan bajunya erat-erat: \"Suamiku, bukankah kau akan membawaku bersamamu?\"\n\nBai Zhi: Mulai sekarang, aku hanya bisa hidup berat bertani. Kamu sebaiknya mengikuti Putra Mahkota.\n\nPutri: \"Aku bersedia menemanimu, pria pertanian dan wanita menenun.\"\n\nBai Zhi: \"...\" Tapi aku perempuan!\n\nPS:\n\n1. Pemanasan perlahan, tanpa fondasi emosional di awal.\n\n2. Banyak tempat pribadi, dan sejarah seratus yue tidak diketahui.\n\n3. Tulisan ini ramah pemula, jadi seharusnya novel pertanian.\n\nTag isi: novel pertanian, terlahir kembali, cerita manis, berdandan wanita, kuno, serangan utama\n\nKata kunci: Tokoh utama: Bai Zhi, Wei Ziwan │ Tokoh pendukung: Bai Hongmo │ Lainnya: Cerita Manis\n\nRingkasan: Membawa putri ke pertanian!\n\nTema: Kamu selalu butuh rasa misi dan tetap pada semua yang kamu cita-citakan.", "b/h7vW"], ["Saya menghidupi istri saya dengan bertani [melintasi waktu]", "Saya mendukung istri saya dengan bertani [melintasi waktu]", "Da Mao Zhui Yue", 1, "72.111.74.9.170", "210324", 13139, 205, "Profesional modern Shen Nanzhu,\n\nTerlahir kembali sebagai si bodoh kecil di pedesaan kuno,\n\nKetika neneknya meninggal, para kreditur datang ke pintunya,\n\nApakah dia bersedia menjadi selir kreditur,\n\nAtau menikahi Lone Star of Calamity yang dikabarkan, Hua Yu?\n\nSistem: Lone Star of Heavenly Calamity memiliki medan roh, pilih dia\n\nShen Nanzhu berpikir dalam hati bahwa dia sama dingin dan acuh tak acuh seperti Hua Yu,\n\nMungkin dia tidak tertarik mengganggu rencana pertaniannya,\n\nKemudian dia bisa hidup damai sebagai petani kecil.\n\nSiapa sangka setelah menikah,\n\nDi lokasi Shen Nanzhu, gulma dicabut,\n\nHua Yu mengikuti di belakang, membersihkan batu-batu,\n\nShen Nanzhu menggali lubang untuk menanam sayuran,\n\nHuayu mengambil air dan mempupuk,\n\ntak pernah meninggalkannya, seperti anjing besar yang melekat,\n\nKetidakpedulian yang dijanjikan, tanpa ekspresi yang dijanjikan,\n\nWanita di depannya, penuh kasih sayang,\n\nApakah benar Bingzhazi yang menolak menikah dulu?\n\nShen Nanzhu: Jangan datang, itu akan mempengaruhi karierku.\n\nHua Yu: Mulai keluarga sendiri dulu, lalu bangun karier—kamu tahu kan?\n\nShen Nanzhu: Saya hanya ingin bertani.\n\nHua Yu: Ladang cepatku penuh rumput!\n\n~~~~~~", "pm/h2AP"], ["Baik dan buruknya peran pendukung wanita yang terlahir kembali", "Peran pendukung perempuan yang terlahir kembali adalah baik atau buruk", "Fang Bian Mian Jun", 1, "164.35.74.170.9", "191122", 8064, 231, "Baru setelah kematian An Tong, dia menyadari bahwa dia adalah karakter pendukung yang jahat,\n\nSetelah terlahir kembali, awalnya dia ingin menjadi orang baik, berpegangan erat pada paha tokoh utama wanita, dan dengan aman menghindari kematian.\n\nNamun, dia menyadari bahwa meskipun begitu, dia tidak bisa menghindari bencana kehidupan sebelumnya.\n\nTanpa sadar bahwa dia salah memegang kaki penjahat itu, dia memutuskan—\n\nLebih baik melakukan sesuatu yang sesuai dengan citra karakter pendukung penjahat!\n\nAntong: Saya adalah karakter pendukung yang jahat.\n\nXu Xiangru: Lalu kenapa?\n\nAntong: Kamu ingin aku menunjukkan keganasan ku.\n\nXu Xiangru: Oh, tapi aku penjahat terbesar.\n\nAntong: Apakah masih terlambat untuk bangun dari tempat tidur sekarang?\n\n*Panduan Penggunaan*\n\n1. Romansa manis 1V1, pemanasan yang sedikit lambat.\n\n2. Kisah pertanian dengan dalih terlahir kembali\n\n3. Menulis adalah pemula, bahasanya sederhana, dan sejarahnya bersifat alternatif\n\nTag isi: Novel bertani, terlahir kembali, karakter perempuan pendukung, cerita manis\n\nKata kunci: Tokoh utama: Antong, Hsu Hsiang-ru ┃ Tokoh pendukung: Tokoh utama wanita yang kukira bukan pemeran utama wanita asli ┃ Lainnya:", "hymR"], ["Bertani: Pembuatan Gambar Kartu", "Bertani: Kartu Draw Genesis", "Yi Tong Mo Shui", 1, "74.13.9.170", "190722", 6861, 176, "Di Wen, seorang staf Biro Tata Ruang Waktu nomor 301, setelah lelah pergi ke berbagai dunia untuk memperbaiki kekacauan waktu dan tatanan ruang yang disebabkan oleh transmigrator dan reinkarnasi, mengambil pekerjaan yang pada dasarnya adalah istirahat bagi otaknya. Dia dengan antusias berangkat ke dunia yang tidak pernah menghasilkan manusia.\n\nKetika Di Wen menarik Kartu Harapan pertamanya, dia merasa putus asa......\n\nDi mana orang-orang primitif yang mereka janjikan?! Bagaimana kamu tiba-tiba melompat ke era pertanian?! Bagaimana seseorang dengan konstitusi seperti itu bisa mendapatkan makanan dan bahan di dunia yang begitu primitif?\n\nDan sekarang ada kelaparan, dan mereka mendapat pesta Manchu-Han...... Resepnya?!\n\nTernyata tangan hitam kecil itu sebenarnya tidak cocok untuk kartu dry draw, yang bergantung pada keberuntungan.\n\nDan kenapa bahkan Genesis quest sekarang jadi mekanisme kompetitif?\n\nTugas liburan sekali lagi menjadi keseimbangan tripartit.\n\nSalah satu lawannya adalah seorang wanita yang diam-diam ia kagumi sejak masa mahasiswa, namun tetap berselisih dengannya.\n\nBu Nuan: Tanganku hitam, aku punya segalanya kecuali masih pemimpin klan tanpa uang.\n\nDi bertanya: Tanganku hitam, dan semua orang akan memakanku dengan miskin.\n\nBu Nuan: Aku benci orang ini. Dia memandang rendah kami sebagai seseorang dari Departemen Bisnis, yang tidak bisa dijelaskan.\n\nDi bertanya: Aku benci orang ini. Sejak sebelumnya, dia merasa aku memandang rendah padanya, tanpa alasan.\n\nBu Nuan: Sial, bagaimana aku bisa suka orang seperti itu?!\n\nDi bertanya: Sial, bagaimana dia tahu apa yang kupikirkan?!\n\nTag isi: Sistem Baru Pertanian Benua Lain\n\nKata kunci: Tokoh utama: Di Wen, Bu Nuan ┃ Tokoh pendukung: banyak ┃ Lainnya: gl", "haJ"], ["Panduan Pertumbuhan Jiaohua [terlahir kembali]", "Panduan Pertumbuhan Jiaohua [Rebirth]", "Se Qing Mei", 1, "48.74.170", "190429", 51226, 327, "I ...... Permaisuriku sangat garang, aku lebih suka dia.\n\nDengan kematian saudaranya, pangeran muda yang dulu tidak disukai tiba-tiba menjadi kaisar baru.\n\nKaisar muda itu lembut dan pemalu; bahkan suara paling keras dari para jenderal istana pun bisa menakuti mereka.\n\nNamun kaisar muda ini berani menentang kecaman dunia, mengabaikan petisi para pejabat, dan dengan berani mengangkat selir kesayangan mendiang kaisar sebagai permaisuri!\n\nNanti,\n\n\"Yang Mulia, Yang Mulia diam-diam memecahkan biji bunga matahari lagi saat pengadilan hari ini.\"\n\n\"Yang Mulia, PR kaisar tidak lulus hari ini.\"\n\n\"Yang Mulia, hari ini Yang Mulia pergi mendengarkan Selir Jia memainkan zither lagi.\"\n\n\"Yang Mulia......\"\n\nPejabat: Kaisar pasti dihukum lagi oleh Permaisuri tadi malam. Lihat dia hari ini—matanya merah lagi. Sayangnya, Kaisar tidak berguna, dan itu juga pekerjaan berat bagi Permaisuri.\n\nKaisar muda: Permaisuri yang dia jadikan dirinya sendiri, dia akan menghargainya meskipun harus menangis.\n\nArtikel ini adalah Sinopsis:\n\nSinopsis:\n\nUntuk membantu kekasihnya membersihkan namanya sebagai selir muda Song San, Gu Ci menawarkan diri untuk kedua kalinya dan pergi ke medan perang, berharap menggunakan pencapaian militernya sebagai pertukaran dengan kebebasan kekasihnya.\n\nNamun, tepat saat ia hendak kembali sebagai pemenang, kekasihnya keliru mengira ia telah meninggal di medan perang dan menggantung diri......\n\nHidup kembali, kekasihnya masih gadis kecil yang jelek. Gu Ci memutuskan: memanjakan istrinya secepat mungkin, jangan terlambat. Semakin dekat bulan dulu, manjakannya dulu, dan menikahinya saat dia dewasa.\n\nSinopis Harian:\n\nPada suatu waktu, ada seorang wanita muda yang mengangkat seorang gadis kecil jelek di pinggir jalan.\n\nGadis jelek itu rapuh dan halus, tak bisa diangkat oleh bahu atau tangan, dan saat garang, matanya penuh air mata.\n\nPenduduk desa menghela napas: semua yang melihatnya tahu dia gadis jelek, tapi yang tidak tahu lebih baik menganggapnya harta berharga.\n\nBig Girl: Dia anak kecilku yang berharga.\n\nKemudian, gadis jelek itu tumbuh menjadi kesayangan kecil yang dicintai, dan semua orang iri serta iri: Bagaimana kamu membesarkan kekasihmu?\n\nGadis muda itu berkata serius: Aku memanjakannya.\n\nPetunjuk Penggunaan:\n\n1. Novel pertanian, benar-benar kehidupan sehari-hari yang hangat di rumah\n\n2. Manis, manis, manis, manja, saling manis dan memanjakan\n\nKarya yang telah selesai: \"Mengantar Sayuran dengan Cinta\"\n\nBunga lily dunia adalah satu keluarga, dan kita semua memiliki nama keluarga Bai.\n\nTag isi: Novel bertani, terlahir kembali, tamparan di wajah, cerita manis\n\nKata kunci: Tokoh utama: Gu Ci, Lin Jiaojiao ┃ Tokoh pendukung: ┃ Lainnya: Manis dan sangat memanjakan\n\nPendahuluan Karya:\n\nUntuk membantu kekasihnya membersihkan namanya sebagai selir muda Song San, Gu Ci menawarkan diri untuk kedua kalinya dan pergi ke medan perang, berharap menggunakan pencapaian militernya sebagai pertukaran dengan kebebasan kekasihnya. Namun, tepat saat ia hendak kembali sebagai pemenang, kekasihnya salah mendengar kata-kata kerabat tercela dan keliru mengira ia telah mati dalam pertempuran, menggantung diri...... Mendapat kesempatan kedua dalam hidup, Gu Ci memutuskan untuk segera menjauh dari kerabat yang merepotkan itu, bekerja keras untuk menjadi kaya, dan mengubah kekasihnya menjadi istri kecilnya.\n\nPenulisannya halus dan plotnya koheren, terutama detail kecil dalam kehidupan sehari-hari yang sangat tulus dan menghangatkan hati. Penulisan mengalir lancar, karakter-karakternya dikembangkan dengan baik, dan kepribadian serta emosi mereka berubah secara alami seiring cerita berkembang. Gaya penulisannya hangat dan sederhana, dengan dialog yang ceria dan lucu, namun setelah refleksi matang, tetap mengandung filosofi dan wawasan kehidupan. Ini adalah novel pertanian yang menghangatkan hati dan sangat baik.", "hvFc"], ["Terlahir kembali sebagai Alat Batu untuk Bertani", "Alat Batu Reborn untuk bertani", "Gua Bu Xian", 1, "74.170", "181111", 14671, 185, "Berhati-hatilah saat menyeberang jalan. Tang Zheng terbangun dari kecelakaan mobil dan tidak menemukan bangunan tinggi di sekitar, lalu lintas yang padat, hanya sekelompok manusia primitif yang saling bergantung untuk bertahan hidup. Pada era Neolitikum sepuluh ribu tahun yang lalu, era ledakan besar, dia menggunakan pengetahuan dari ingatannya untuk memimpin rakyatnya menuju kehidupan yang stabil.\n\nTag isi: Kebangkitan Novel Bertani\n\nKata kunci: Tokoh utama: Tang zheng, Wu Jing ┃ Tokoh pendukung: ┃ Lainnya:", "hr4F"]];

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
const GS: number[] = [6, 5, 6, 2, 4, 6, 0, 0, 6, 4, 0, 6];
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
