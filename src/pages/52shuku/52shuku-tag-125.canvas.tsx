import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Identitas rahasia";
const SUMMARY = "Rak tag Identitas rahasia katalog novel GL 52shuku: 15 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Identitas rahasia";
const SUB = "15 novel · tag Identitas rahasia · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Masuk ke dunia novel", "sub": "355 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Lintas dunia cepat", "sub": "273 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Bertani dan membangun hidup", "sub": "201 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Kuliner", "sub": "92 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Setia seperti anjing", "sub": "87 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Siaran langsung", "sub": "60 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Permainan tanpa batas", "sub": "55 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Dunia kerja", "sub": "51 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Intrik istana", "sub": "23 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Esports", "sub": "17 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Yuri modern · Dunia kerja", "sub": "17 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Identitas rahasia", "sub": "15 novel", "url": "/52shuku/52shuku-tag-125/", "current": true}, {"key": "t126", "title": "Manis dan dimanja · Kuliner", "sub": "15 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Manis dan dimanja · Melahirkan anak", "sub": "15 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Tukar jiwa", "sub": "11 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Detektif", "sub": "7 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Dunia perempuan berkuasa", "sub": "7 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Masuk ke dunia novel", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Manis dan dimanja · Lintas dunia cepat", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Bertani dan membangun hidup", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Tokoh tumbal", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Kiamat", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Kuliner", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Setia seperti anjing", "Pemalas", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Siaran langsung", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Permainan tanpa batas", "Yuri modern · Rujuk kembali", "Zombie", "Dunia kerja", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Yuri modern · Tokoh utama uke", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Guru dan murid", "Licik di balik senyum", "Yandere", "Era Republik Tiongkok", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Intrik kekuasaan", "Yuri modern · Sistem", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Intrik istana", "Metafisika", "Manis dan dimanja · CEO keluarga kaya", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Lintas anime", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Esports", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Yuri modern · Dunia kerja", "Dibenci semua orang", "Identitas rahasia", "Manis dan dimanja · Kuliner", "Manis dan dimanja · Melahirkan anak", "Kesayangan semua orang", "Fanfiksi Impian Paviliun Merah", "Sentinel dan Guide", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Tukar jiwa", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Ujian kekaisaran", "Bangsa serangga", "Detektif", "Dunia perempuan berkuasa"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Aku juga diam-diam dicintai hari ini", "Hari ini, aku diam-diam hancur lagi", "Qing Kong San", 0, "125", "261112", 119, 11, "Christie, yang dikirim untuk bermain sebagai Malaikat Maut dalam permainan isekai, belakangan ini merasa gelisah.\n\nPendeta yang biasanya sibuk selalu mengungkapkan perasaan aneh kepadanya, baik sengaja maupun tidak.\n\nElf itu, yang selalu agak garang padanya, juga kadang memerah padanya.\n\nBagaimana dengan wanita manusia yang dapat diandalkan? Tidak, berhenti tersenyum bodoh. Kamu cuma ambil bunga dan kasih ke dia.\n\nDewa Kematian yang sangat kuat x seorang imam serius yang diam-diam jatuh cinta\n\nFilm pendek, direncanakan selesai dalam setengah bulan.\n\nDi dunia lain, apakah semua orang menyukai Malaikat Maut?\n\nTag isi: Game, game online, tamparan wajah, sistem, novel anonim, ceria, naga overpower\n\nTokoh utama: Christie, sang Pendeta; Lainnya: Tidak ada\n\nRingkasan: Oh, tidak suka aku!\n\nTema: Kuat dan berani", "12_b/bkfRW"], ["Pemberhentian sementara", "Berhenti sementara", "Nian Tao", 1, "84.13.125.43.56", "260917", 1127, 29, "\"Apa yang kau lari tujuh tahun lalu? Tidak mau bertanggung jawab? ”\n\n\"Dari mana istri kalian berasal?\"\n\nShen Jinglan: \"Saya tidak tahu, apakah itu dikeluarkan oleh sekolah?\" ”\n\nHong Nian: \"Aku tidak tahu, apakah itu tertangkap di klinik sekolah?\" ”\n\n\"Sebenarnya, aku bisa tahu kadang kamu pura-pura. Aku ingin bilang, mulai sekarang, kamu tidak perlu mencari alasan lagi untuk datang padaku.\"\n\n\"Dari mana cedera perut itu berasal?\" Hong Nian menelusuri bekas luka di perut Shen Jinglan dengan jarinya.\n\n\"Tangkap penjahat.\"\n\n\"Apakah sakit?\"\n\n\"Sekarang rasanya agak sakit lagi, dan aku butuh seseorang untuk menghiburku.\"\n\n\"Aku suka kamu, itu fakta. Kamu satu-satunya pelabuhan yang bisa aku singgah sementara saat aku lelah. Untungnya, saya bisa berlabuh di sini seumur hidup. ”\n\nPacar yang lebih muda, detektif× pacar yang lebih tua, dokter sekolah, memiliki selisih usia enam tahun. Kadang-kadang, cerita sampingan muncul untuk melengkapi cerita utama.\n\nTag isi: Kekasih muda, urban, rekonsiliasi cermin yang rusak, identitas alternatif, naksir rahasia, cinta tumbuh seiring waktu\n\nTokoh utama: Shen Jinglan, Hong Nian; Pendukung Tokh: Chen Yu, Yan Jin; Lainnya: Dokter sekolah kekasih yang lebih tua × detektif kekasih muda\n\nRingkasan: Berhenti di menit terakhir, akhirnya tinggal di sana seumur hidup.\n\nTema: Hargai segala sesuatu di masa kini", "17_b/bkfdY"], ["Mengikat jari/Mengintip di belakang kakak perempuan iblis", "Mengikat jari / mengintip kakak perempuan tuan iblis", "Ming Chao Yue Xi", 1, "17.22.125.21.76", "260727", 2350, 137, "Perjalanan kakak senior yang gelap mengejar cinta: kejang paksa (salah, mengguncang dunia)\n\n——\n\nHari itu, kakak perempuan saya membunuh saya dengan satu pedang, tapi dia tidak pernah membayangkan saya akan hidup kembali dan mendekatinya dengan identitas lain—bukan untuk hal lain, tapi untuk membalas serangan pedang itu.\n\nTapi apakah ada yang salah dengan bagaimana sesuatu berkembang?\n\nCahaya bulan putihnya, tahi lalat cinnabar, kenapa mereka semua aku?\n\n——\n\nJika kamu mencintaiku, kenapa kamu masih membunuhku? (Godaan tidak masuk akal)\n\n…… Kamu bukan dibunuh olehku; kamu bunuh diri. (Hati hancur oleh kematian)\n\n——\n\n\"Jika akhir hidupmu memang ditakdirkan mati, kenapa tidak membiarkanmu benar-benar ...... Mati bersamaku. ”\n\nJudul asli: \"Setelah Mengintip Kakak Senior Iblis\"\n\nTips Wen Xing: Bagian bawah mungkin tidak muncul di tempat bagian bawah muncul, tapi bagian bawah selalu ada di mana pun bagian atas muncul~ Perhatikan tag\n\n··· ——·· ——·· ——·Garis Batas·——·· ——·· ——···\n\nEkstra Drop Acak:", "27_b/bke3H"], ["Terlalu manis! Gadis sekolah yang imut dimanjakan oleh kecantikan sekolah yang dingin", "Terlalu manis! Gadis junior yang lembut dan imut dimanjakan oleh kecantikan sekolah yang keren", "Bu Chi Wo Bian Cao Ne", 1, "125.71.7", "260323", 4039, 229, "[Dua pemeran utama wanita + tanpa pemeran pria + HE + yuri + kedekatan + romansa manis + manis tinggi + slow burn + keduanya murni + komedi + komitmen bersama + kehidupan sehari-hari super manis + identitas tersembunyi]\n\n[Pelukis jenius enerjik dan imut junior VS kelas akhir kecantikan sekolah yang dingin di luar tapi licik di dalam]\n\nShen Qingxian dari Universitas A dingin dan dingin, dikenal di seluruh sekolah sebagai bunga langka yang hanya bisa dikagumi dari kejauhan.\n\nMahasiswa baru Xia An'an memiliki dua rahasia:\n\n1.\n\nDiam-diam dia mencintai Shen Qingxian selama bertahun-tahun.\n\n2.\n\nDia adalah istri seorang selebriti internet yang mengkhususkan diri dalam melukis Shen Qingxian...... Ilustrasi fanfic.\n\nHingga suatu hari, karena kecelakaan, identitas rahasia Xia An'an benar-benar terungkap!\n\nSaat dia gemetar,\n\nShen Qingxian yang biasanya dingin memojokkannya, ujung jarinya dengan lembut melingkarkan dagunya, matanya berkilat:\n\n\"Kudengar kamu sangat suka melukis...... Membully aku? ”\n\n\"Mau ke kamar dan ambil sesuatu yang nyata?\"\n\nKemudian, seluruh sekolah terkejut.\n\nBahwa senior Shen, yang bahkan tidak melirik anak laki-laki yang menyerahkan surat cinta, benar-benar memeluk seorang junior perempuan di tengah hujan deras dan menghiburnya?\n\nXia An'an menutupi wajahnya yang memerah dan memposting di media sosialnya: \"Tolong!\" Persona dewi dinginnya runtuh, tapi secara pribadi, dia sebenarnya adalah persona yang sangat cemburu dan lengket! ”\n\nDetik berikutnya, Shen Qingxian langsung menjawab, \"Jadilah baik, pulanglah. Tempat tidurnya hangat.\" ”\n\nDari kampus hingga gaun pengantin, dari cinta pada pandangan pertama hingga menua bersama.\n\nSeluruh buku ini bebas dari siksaan, dengan kandungan gula 100%, tolong bawa insulin sendiri!\n\nTag: Pemeran utama wanita ganda, kampus, cinta murni, modern, akhir bahagia, keduanya murni\n\nVolume Satu: Bulan di Balik Awan", "23_b/bkdqP"], ["Gadis jahat yang masuk ke dunia novel, dia menangis ketika dia dicium oleh pahlawan wanita yang dingin itu", "Penjahat itu berubah menjadi sebuah novel, dia dicium dan menangis oleh pahlawan wanita yang dingin dan dingin", "Sylvino", 0, "125.21.47.2", "251223", 6341, 167, "[Tokoh utama wanita ganda + novel cerita alternatif + cerita manis + penebusan bersama]\n\n[Dingin dan licik, sang master sejati vs. jenius musik yang lembut dan tangguh, palsu sebagai umpan meriam]\n\nSetelah kecelakaan mobil, Chi Wantang bertransmigrasi menjadi tokoh wanita kedua yang paling menyebalkan dan kejam dalam novel fantasi identitas alternatif ini.\n\nMemikirkan kematian tragis pemilik asli di jalan, Chi Wantang gemetar dan memutuskan untuk menjadi simp paling setia Xie Ran mulai sekarang.\n\nBercanda, dalam cerita tokoh wanita yang kuat seperti ini, tidak ada yang lebih aman daripada berpegangan erat pada paha Tokoh Utama.\n\nTapi...\n\nSuatu hari, saat Chi Wantang terbangun, ia menatap orang di sampingnya, sangat bingung.\n\nJadi, langkah mana yang salah?\n\n.\n\n17 tahun pertama Xie Ran adalah anak yang terlupakan dan ditinggalkan, satu-satunya penghiburannya dalam kegelapan adalah sebuah surat yang dicap dengan berbagai cat api yang sesekali muncul di kotak surat rumah tua itu.\n\nXie Ran tahu orang yang mengirim surat itu adalah orang yang lewat tak terlihat dan tak kasat mata, tapi meski begitu, dia tetap menantikan surat-surat cahaya yang mungkin muncul kapan saja.\n\nSampai rumah tua itu dihancurkan, dan rahasia yang unik baginya diambil.\n\nXie Ran merasa cukup beruntung tidak pernah bertemu orang itu dalam hidupnya, tapi...\n\nMelihat anak di sampingnya yang tiba-tiba menjadi manja dan pemalu, mata Xie Ran berkedip saat ia menggenggam erat tangan yang terulur di kegelapan.\n\nKali ini, dia tidak akan melewatkannya lagi.\n\nJuga dikenal sebagai \"Surat Langit\"\n\nP.S. Akan ada beberapa tepukan dan pengungkapan, tapi fokusnya terutama pada romansa, pada dasarnya sebuah pai manis yang menyembuhkan.", "23_b/bkcgD"], ["Kenakan identitas rahasia dan terlahir kembali: Shura Field menganggap saya sebagai favorit grup", "Menyamar dan terlahir kembali: Battlefield memperlakukan saya sebagai favorit kelompok", "Mu Xue Heng", 0, "125.17.128", "251111", 2538, 134, "[Seri Alam Ilahi Bagian 2 | HE | Pemeran Wanita Ganda | Penerima Utama dan Perawatan Kelompok | Omongan Konyol]\n\nAdik Perempuan Muda yang Lembut dan Percaya Diri dari Jalan Semua Makhluk Hidup X Kakak Perempuan Dingin dan Licik dari Jalan Jalan yang Kejam\n\nHe Xiunuan mati demi nyawa massa, menderita kejahatan dari banyak hantu; roh primordialnya hancur, dan tubuhnya berubah menjadi abu. Satu-satunya penyesalan adalah setelah pengakuannya ditolak oleh kakak senior yang dingin itu, dia melemparkan hadiah itu dari tebing.\n\n—Hadiahnya sangat mahal!\n\nSetelah kelahiran kembali, He Xiunuan tetap setia pada dirinya yang sebenarnya dan berjalan di dunia sendirian.\n\nHe Xiunuan memakai nama samaran baru!\n\nHe Xiunan gagal memulai dengan sukses! Medan perang tiba!\n\nTidak peduli nama samaran apa, tujuan utamanya adalah menghancurkannya berkeping-keping!\n\nDan ...... Kakak Senior Qingleng menatapnya seolah ada sesuatu yang aneh darinya.", "11_b/bkbCf"], ["Apakah dia tidak termasuk dalam daftar hari ini? [Game online holografik]", "Apakah posisi nomor satu turun hari ini? [Permainan Online Holografis]", "Duo Meng Xian Fan Rao", 1, "125.6", "250823", 1851, 120, "Dua raksasa game yang kuat, seekor anak kucing dengan mulut penuh × rubah yang pendiam.\n\nNaikkan level dan lawan monster bersama teman dan keluarga konyol~\n\nSinopsis I:\n\nBukan orang pertama.\n\n#terkejut! Nomor satu dan muridnya sama-sama muncul lagi di pengumuman dunia!#\n\nNamaku Feng Xiaoxiao. Belum lama ini, aku adalah pemain nomor satu yang membuat keributan di game, dan tak lama kemudian, aku menjadi pemula kecil yang berdiri di pintu masuk desa pemula.\n\nMeskipun saya diambil sebagai murid oleh mantan musuh bebuyutan saya tepat setelah meninggalkan desa pemula, dan meskipun guru saya selalu memberi saya berbagai perlengkapan, pakaian keren, hewan peliharaan, dan tunggangan saat saya naik level melewati monster dan level—saya tidak pernah lupa tujuan saya.\n\nTujuanku adalah menemukan mantan rivalku, guruku saat ini, seorang wanita bernama Dixiang untuk membalas penghinaan masa laluku!\n\nAkhirnya, saya mencapai level maksimal dan menantang Desa Kekaisaran lagi.\n\n\"Aku, Feng Xiaoxiao, akan melakukan kejahatan yang mengkhianati guru dan leluhurku hari ini!\"\n\nSaya merasa menang, bertekad untuk menyelesaikan masalah dengannya sekali lagi.\n\nKetika panah berbulu dari Dixiang melesat di depanku, aku mendengar dia mendekat dan berkata, \"Aku suka kamu.\"\n\nTanganku gemetar, jantung Dao-ku bergetar.\n\nMeskipun kamu tipe idealku dalam segala hal dan selalu baik padaku, ......\n\nBaiklah.\n\nAku juga suka kamu.\n\nSinopsis II:\n\nDi bawah sinar bulan, angin menderu dan ia kalah, berjanji dengan kebencian untuk bangkit kembali dan membalas penghinaan masa lalu.\n\nNamun secara tak terduga, ia benar-benar mengambil alias baru dan menjadi murid musuh bebuyutannya. Wajah dingin sang lawan berubah sepenuhnya patuh padanya.\n\nFeng Xiaoxiao: (Meraih) Master, aku mau ini—[Kostum server yang sangat langka dan berharga]\n\nDixiang: (menendang banyak pesaing) Oke, ini dia.\n\nFeng Xiaoxiao: (Menghubungi) Master, aku mau ini—[Senjata kelas harga tinggi dilelang di seluruh server]\n\nDesa Kekaisaran: (Mengambil brankas pribadi bertahun-tahun) Oke, beli.\n\nFeng Xiaoxiao: (Tertipu oleh kecantikan server itu untuk menyerang) Master, aku mau lebih......\n\nDixiang: Mau aku? (Mengusap dahinya dan tersenyum sinis) Aku benar-benar tidak bisa berbuat apa-apa padamu.\n\nFeng Xiaoxiao: ?! Bukan aku......\n\nSetelah lama, Feng Xiaoxiao menghela napas dalam-dalam ke arah cahaya bulan di luar jendela, \"Saat kamu menjadi muridmu, kamu juga bilang kamu tembaga neodovia.\" ”\n\nWajah Dixiang tenang, tangan disilangkan di dada: \"Kau tidak pernah bilang kau bulan sabit.\" ”\n\n——\n\nDixiang, yang telah mendominasi tangga lagu game selama lebih dari setahun, hanya pernah tersandung oleh satu orang, dan itu dua kali.\n\nID game orang itu adalah Shangxing Yue. Dia adalah pemain yang sangat aktif dan suka bertarung di mana saja. Dia hanya berhenti setelah kalah dari dia dalam pertandingan satu lawan satu dan menonaktifkan akunnya, dan sejak saat itu, dunia tanah air kekaisaran menjadi jelas.\n\nSampai dia mengambil akun baru Bulan Seperempat Pertama sebagai muridnya, membesarkan harimau sebagai ancaman.\n\nSampai dungeon tersulit dalam game ini, wanita yang mengenakan ID First Quarter Moon tapi jelas muridnya memotong jalannya ke puncak dengan satu pedang.\n\nMemegang mahkota kemenangan di akhir permainan, murid yang mengkhianati guru dan leluhurnya mencium bulu matanya dengan kekalahan dan meletakkan mahkota di kepalanya.\n\nDia berkata, \"Ini adalah kemenangan bersama kita. ”\n\nTag isi: Game, game online, cerita manis, novel rahasia, konyol, holografik, master dan murid\n\nTokoh utama: Angin berdesir, bersinar terang\n\nLainnya: Game online holografik, cerita konyol yang manis dan memuaskan, favorit\n\nRingkasan: Kamu dan aku tak terkalahkan\n\nTema: Belajar mencintai", "23_b/bkazO"], ["[Fanfiksi Conan] Ketika kekuatan super yang tidak berguna melewati Mingke", "[Conan Fanfiksi] Ketika seorang pecundang berkekuatan super bertransmigrasi menjadi ratu Conan yang terkenal", "Wo Yao Ni A", 1, "131.125.26", "250719", 2614, 137, "Transmigrasi supranatural: Anak anjing atas V dengan pantat ratu yang glamor\n\nPenyerang wanita asli, konten novel mengandung unsur konspirasi.\n\nDistillery Maniac, apa!? Dan itu CIA!\n\nAnggota non-Merah, baik sisi hitam maupun putih, terlibat, yang berdedikasi untuk menghilangkan penyulingan ini.\n\nKenapa Kakak Bei dianggap bottom? Kalau kamu tanya, itu karena dia punya berbagai seni kuku. Krematorium Suster Bei agak terlambat, di bab 58.\n\nNgomong-ngomong, saran ramah: mulai dari Bab 3, pengalamannya bahkan lebih baik. Bab 1 dan 2 adalah kisah kehidupan masa lalu Tokoh Utama.\n\nSaya tidak akan meninggalkan ceritanya, tidak akan menghilang tanpa alasan. Jika Anda ingin mengikutinya, silakan ikuti\n\nBerikut tiga catatan:\n\n1. Tokoh utama memberontak di tahap awal dan akan menyerang FBI; di tahap pertengahan hingga akhir, mereka akan bekerja sama dan tidak dapat menerima serangan langsung terhadap Shu Akai (dengan sedikit alur cerita), jadi lakukan dengan hati-hati.\n\n2. Kipas yang bersih, hati-hati. Mengesampingkan semua hal lain, meme Martini sudah resmi dikonfirmasi, dan penulis tidak berniat mengubahnya.\n\n3. Penulis asli harus berhati-hati; banyak latar asli dan adaptasi serius.\n\nJika Anda keberatan dengan hal di atas, harap berhati-hati. Penulis hanya sedang melakukan langkah demi cinta, takut akan perundungan siber. Ini pertama kalinya saya menulis, mohon dipahami, saya akan menjadi semakin terampil—\n\nTag isi: Transendensi Waktu dan Ruang, Kelahiran Kembali, Conan, Identitas Alternatif, Figur Kertas\n\nTokoh utama: Losia, Vermouth\n\nRingkasan: Kisah anak Sister Beckham yang tumbuh dari kekasih muda yang manja menjadi anjing serigala\n\nTema: Ai Beijie, Ai Beijie, Ai Beijie, atau Ai Beijie", "19_b/bjZSH"], ["Bos level penuh pengemis cantik", "Bos level maksimal, pengemis tampan", "Feng Juan", 0, "125.29.2", "250630", 2368, 197, "Lima tahun lalu, seorang gadis desa menemukan pengemis\n\nLima tahun kemudian, Chu Agung mendapatkan seorang permaisuri\n\nLin Yanmei menebang kayu menuruni gunung, menginjak gumpalan kelembutan, membentuk garis besar... Seperti manusia!\n\n\"Apa yang kamu lakukan?\" Dia menatap wanita di tanah, wajahnya penuh keputusasaan, mengerutkan dahi saat bertanya.\n\n\"Tunggu kematian, jangan ganggu aku...\"\n\nJiang Wanli hanya ingin \"berjalan sampai ujung air,\" tapi dipaksa diculik oleh seorang gadis liar dan dipaksa—\n\nMenanam kacang di kaki gunung selatan!\n\nLin Yanmei mengangkatnya seperti mengangkat kelinci; dia tak sanggup melihat kehidupan yang indah dan menyedihkan bertahan sendiri\n\nNamun tak terduga, pengemis ini terampil di semua bidang, dan selain tubuhnya yang lemah, ia tidak mengalami masalah\n\n\"Hei, aku menemukan harta karun!\"\n\nJiang Wanli memutar matanya dan bergumam pada dirinya sendiri, \"Nak.\" ”\n\nDia dingin di permukaan tapi lembut di dalam, dan membuat gadis Mao menjadi perdana menteri pahlawan\n\nLalu—semuanya ada di kantongmu!\n\nLin Yanmei membesarkan pengemis kesepian selama tiga tahun,\n\nPada hari Putri Mahkota, yang telah hilang selama tiga tahun, kembali, dia pingsan di Aula Tahta Emas\n\nTerbangun lagi, di sampingku adalah aroma lilin merah dan anggur, dengan giok lembut di pelukanku\n\nMata phoenix Jiang Wanli bergeser: \"Kau membesarkanku selama tiga tahun, dan aku akan membalasmu tiga kali seumur hidup.\" ”\n\n[Panduan] Sejarah dinasti alternatif, cerita ringan dan manis, menampilkan pemeran ansambel wanita;\n\nGaris pertumbuhan dari pedesaan ke rakyat biasa hingga ke istana, sebuah sistem pembangunan\n\nKaisar dan jenderal bisa saja perempuan, perempuan bisa menikah, dan ada pasangan sekunder\n\nTag isi: Markis Istana, Kehidupan Rakyat Biasa, Pertemuan Cinta-Benci, Cerita Manis, Identitas Alternatif\n\nLainnya: intrik politik, tapi manis\n\nRingkasan: Siapa yang mendapatkan pengemis mendapatkan dunia\n\nTema: Kumpulkan kebajikan dan berbuat baik, maka angin sepoi-sepoi akan datang secara alami", "30_b/bjZEa"], ["Wanita kaya yang berkencan online sebenarnya adalah ratu Baiyue Guangying", "Romansa online dengan seorang wanita kaya ternyata menjadi ratu cahaya dan bayangan", "Quan Mai Tu Si Mian Bao", 1, "125.2", "250524", 3024, 90, "Idola Xiao Xia adalah Aktris Qi.\n\nDia secara terbuka menyatakan dukungan kuatnya untuk Qi Xue: dia menggambar fan art untuk Qi Xue, menggunakan \"anjing Ratu Qi\" sebagai foto profil Weibo, dan mengenakan kaos dengan warna pendukung saat bepergian......\n\nKegiatan harian Xia Yu:\n\n1. Gulir berita terkait Qi Xue.\n\n2. Memposting pujian untuk pujian pelangi Qi Xue\n\n3. Mengobrol dengan teman dekat tentang Qi Xue\n\nSeiring waktu, hanya satu wanita lembut dan kaya, yang juga penggemar salju, tidak menghalanginya.\n\nPihak lain sibuk dengan pekerjaan dan tidak bisa membalas pesan tepat waktu. Tapi setiap pidato panjang yang dibuat Xia Yu, kakak itu akan membaca dan setidaknya meninggalkan \"Mm\" sederhana.\n\nPerlakukan sebagai \"dibaca\".\n\nXia: Ayo tonton editan Olaf! Dia sangat jago berakting! Kenapa istri dewi saya harus hadir langsung di acara itu! Tak heran halaman utama saya bersinar hari ini—ternyata saya bertemu dewa! (Delapan belas pujian berturut-turut)\n\nGui Yun: (Tiga jam kemudian) Mm. Aku sudah punya tanda tangan untuk roadshow, ingat untuk mengambilnya dalam beberapa hari. Poster bertanda tangan .jpg\n\nXia: Apakah kamu punya materi dari check-in amal minggu lalu? Aku akan kirim kotak, tidak! Kirim sedikit? Tanpa sengaja menghabiskan semua uang jajannya...... Anjing .jpg menangis\n\nGui Yun: (Pagi berikutnya) Aku makan satu porsi, tapi kalau aku tidak punya uang untuk makan, bilang saja. Selfie tanpa wajah .jpg\n\nXia Yu dengan gugup menyimpan ponselnya, sama sekali tidak menyadari ada naskah yang menunjukkan sudut di latar belakang selfie.\n\nSampai suatu hari......\n\nSetelah menghadiri acara itu, Xia Yu menemukan seseorang yang tak pernah ia bayangkan di koridor hotel.\n\nLampu-lampu berwarna kuning redup, dan bagian depan serta belakang tertutup karpet merah tua. Qi Xue berdiri di tengah koridor, rambut gelapnya berserakan seperti ganggang. Dengan mata phoenix, dia meliriknya dan tanpa ragu melemparkan dirinya ke pelukan Xia Yu.\n\n\"Peluk aku erat......\" Aroma alkohol samar bercampur aroma menyenangkan menyelimuti Xia Yu, tangan dan kakinya kaku.\n\nTak sempat baginya untuk bertanya-tanya apa sentuhan lembut yang menyentuh telinganya itu.\n\nGui Yun: Lalu?\n\nXia: Tentu saja aku cepat-cepat menjauhkannya!\n\nXia: Idol tetaplah idola! Bagaimana mungkin seorang idol bisa menjadi istri!\n\nXia: Ngomong-ngomong, kakak, bukankah kamu bilang kita akan keluar bersama setelah selesai akhir-akhir ini? Aku juga bebas! Anak anjing itu .jpg dengan sebatang mawar di mulutnya\n\n\"......\" Qi Xue meletakkan ponselnya di depannya dan menghela napas pelan.\n\nSetelah menghabiskan begitu banyak waktu membimbing anak-anak untuk mencerahkan, rasanya ...... Mengemudi ke arah yang salah?\n\nAktris lembut dan menawan x gadis manis kaya penggemar generasi kedua\n\nInstruksi Diet:\n\n1. Cinta pertama ganda cerita manis, cerita pendek\n\n2. Sejarah alternatif modern dengan latar belakang pernikahan sesama jenis\n\n3. Tokoh Pendukung memiliki pasangan sekunder, tapi tidak banyak digambarkan\n\n2024.6.2\n\nTag isi: Urban, Pertemuan Takdir, Cerita Manis, Cerita Alternatif\n\nPerspektif Tokoh Utama: Xia Yu berinteraksi dengan Qi Xue\n\nRingkasan: Bagaimana seorang idol bisa menjadi istri?!\n\nTema: Cintai hidup, pelajari kariermu, dan kejar mimpimu!", "24_b/bjZjw"], ["Hiburan yang meledak! Pahlawan wanita ini sedang sakit parah", "Hiburan Meledak! Pemeran utama wanita ini sedang sakit parah", "Ben Zhi Jie", 1, "125.0.12", "241127", 1512, 467, "[Industri Hiburan + Tokoh Wanita Abnormal + Akun Rahasia + Oranye]\n\n*\n\nYu Jianning, seorang pasien yang gagal dan berhasil dalam pengobatan fusi kepribadian ganda, meninggal dunia akibat overdosis obat. Ketika dia membuka matanya lagi, dia mendapati dirinya berada di dunia paralel, dan dia masih berada di acara bernama 'Rush Duck!' Adegan pertunjukan bakat 'Idol'?\n\nKomentar 1: Dia sangat cabul...... Jelas tidak melakukan apa-apa...... Bagaimana Anda bisa ......\n\nKomentar 2: Jangan tertipu olehnya, di atas! Dia bukan orang baik!\n\nKomentar 3: Untungnya, dia menjadi selebriti, kalau tidak dia pasti pembunuh mesum!\n\nSaat Xiao Ning dibully......\n\nKepribadian tidak diketahui kakak tertua: ???\n\nKepribadian PUA kakak perempuan kedua: Siapa? Aku akan gaslighting dia sedikit!\n\nKakak ketiga yang sangat menghukum: Hancurkan saja, hidup saya semakin bisa diandalkan.\n\nAdik Keempat yang Konyol: Hah? Ada apa! Aku tidak bisa menghubungimu! Aku tidak akan datang!\n\nKepribadian hemat energi Fifth Sister: Anda bisa membuatnya menjadi lukisan, tapi tidak perlu menghemat energi......\n\nPenipu Kakak Keenam: Semua, silakan bersaksi. Aku benar-benar beruntung. Aku benar-benar tidak tahu bagaimana propertinya dialihkan ke namaku. Huff! Bagaimana uang tunaimu bisa masuk ke sakuku?\n\nSaudari Ketujuh, diduga penerjemah: Semua, pelan-pelan, sopan santun sebelum kekerasan. Tunggu sampai aku mengutuk dalam berbagai bahasa, baru kalian bisa naik.\n\nKepribadian Antisosial: ......\n\n*\n\nTag: modern, sistem, perjalanan waktu, industri hiburan, yuri, atas dan bawah tidak diketahui", "27_b/bjWo8"], ["Jatuh cinta dengan temanmu", "Aku mengawasi temanmu", "Xiao Ban Ya", 1, "10.43.125", "241021", 1176, 196, "Cutie of the World (Versi Kata-kata Kasar) × Raja Iblis Keren (Versi Licik)\n\nPada hari ketika dia merasa ada yang tidak beres dengan pacarnya, Yu Lili mabuk.\n\nKeesokan harinya, ia terbangun di sebuah hotel, di sampingnya terbaring seorang wanita cantik berkulit cerah, berambut hitam, pinggang ramping, dan dada besar, dengan lekuk luar biasa.\n\nSang cantik malas memalingkan wajahnya.\n\nYu Lili sangat ketakutan.\n\nBukankah ini sahabat kakaknya?\n\nTerlalu jauh :)\n\nKemungkinan besar, alur ceritanya dilebih-lebihkan\n\n[Kesalahpahamannya sebenarnya delusi sengajaku. 】\n\n—oleh Tan", "21_b/bjV8s"], ["Cara mengejar pacar yang salah", "Cara yang salah untuk mengejar pacar", "Dao Tian Tang Ku", 0, "4.125.62.15.14", "240912", 1534, 51, "Suatu hari, seniman idola Qiao Lizi menyadari bahwa dia tampaknya jatuh cinta pada orang asing yang belum pernah dia temui.\n\nNamun, netizen ini tampaknya sangat menyukai selebriti wanita bernama Shen Congrong.\n\nQiao Lizi sangat sedih: Apa yang istimewa dari Shen Congrong? Kamu lebih suka aku.\n\nTerutama karena netizen ini mendengar Shen Congrong mengundangnya untuk berkolaborasi dan terus memujinya dengan berbagai cara: \"Ayo!\" Shen Congrong benar-benar keren, manis, dan lembut, cantik, dan memiliki kemampuan akting yang luar biasa!\n\nAkibatnya, Qiao Lizi menjadi semakin sedih dan bersikap semakin tidak senang pada Shen Congrong.\n\nNetizen yang telah tekun meningkatkan popularitas Shen Congrong berkata: Aku semakin takut memberitahu Qiao Qiao bahwa aku Shen Congrong, apa yang harus kulakukan? Menunggu online dengan segera!\n\n===\n\nShen Congrong tampil dalam drama anak-anak pertamanya pada usia enam tahun, dan sejak itu menjalani perjalanan berdarah dan penuh gejolak, meraih grand slam penghargaan emas di usia muda.\n\nTapi dia tidak akan pernah melupakan momen pertama kali bertemu Qiao Lizi saat berusia tujuh belas tahun.\n\nAtap gedung seni disinari sinar matahari, dan wanita muda itu berambut panjang seperti air terjun serta mengenakan topi lebar. Di belakangnya, rak penuh mawar merah mekar membuat seseorang merasa seolah-olah memasuki dimensi dongeng.\n\nDia mengumpulkan informasinya seperti burung murai, mendekatinya berputar-putar, tetapi metodenya terlalu tidak langsung dan akhirnya menjadi miliknya ...... Netizen.\n\nKemudian, Qiao Lizi melakukan debut. Saat itu, Shen Congrong, yang sudah mapan di industri film, mengumpulkan keberanian untuk mengundangnya membintangi film baru yang sedang diproduksinya.\n\nDia menolak tanpa berkedip.\n\nCinta pada pandangan pertama, didevosikan pada kedalaman bayang-bayang\n\nx\n\nIdol berbakat yang menonjol seperti penunggang kuda\n\nTag isi: Keluarga Kaya, Cinta Setia, Industri Hiburan, Cerita Manis, Novel Cerita Rahasia, Ringan\n\nKata kunci: Tokoh utama: Qiao Lizi, Shen Congrong ┃Tokoh pendukung: ┃Lainnya:\n\nRingkasan: Tersesat dalam perjalanan menyelamatkan negara dengan cara tidak langsung\n\nTema: Ketekunan adalah kemenangan", "12_b/bjViO"], ["Gunung dan sungai pecah", "Gunung dan sungai hancur", "Zhu Shi Meng", 0, "37.125.72", "240711", 1493, 131, "Qin Podao tidak menunjukkan belas kasihan kepada orang luar dan menggunakan segala cara yang diperlukan, mengikuti perintah kaisar hari demi hari selama sepuluh tahun, apapun yang terjadi. Oleh karena itu, Qin Podao, sebagai bilah tertajam dari kaisar Dinasti Lin, menstabilkan rezim kaisar namun melakukan berbagai perbuatan kotor, sehingga istana dan rakyat mengutuknya.\n\nDalam hidupnya yang membosankan dan panjang, gejolak terbesar yang pernah dialami Qin Podao adalah menikahi putri ketiga. Setiap kali berhadapan dengan putri ketiga yang secara resmi dinikahinya, dia tanpa sadar melunak, dengan pikiran yang tak terlukiskan seperti burung lelah yang kembali ke sarangnya.\n\nDelusi anak itu pada akhirnya tidak mampu bertahan dari kenyataan.\n\n\"Lin Shou, mari kita cerai.\"\n\nQin Podao mengangkat cangkir tehnya, memeluk pelayan muda itu dengan tenang, sama sekali mengabaikan kebanggaan Lin Shou untuk kerumunan.\n\nPasangan dongeng yang dilihat oleh orang lain kemudian berpisah.\n\nQin Podao berdiri sendirian di sisi dunia yang berlawanan, menahan banyak pembunuhan dan pengkhianatan dari semua orang, namun ia tetap menjadi algojo paling kotor dan paling setia di bawah kaisar tanpa keluhan.\n\n\"Bang bang, bang bang, bang bang.\"\n\n…………\n\nPejabat sipil yang kemudian memulihkan catatan sejarah semuanya menyebutnya \"orang gila!\" ”", "11_b/bjU00"], ["Pelukis wanita", 0, "Zhou Er Wa", 0, "37.125", "240406", 923, 246, "[Novel Identitas Alternatif +|+ Penyerang Tahap Akhir Menyamar sebagai Pria +|+ Potret Kelompok Perjuangan Kekuasaan +|+ Empat tokoh Utama]\n\n· [Pantat perempuan bisu dari keluarga bangsawan vs. atasan seniman perempuan]+\n\n[Permaisuri Dinasti Bottom vs. Permaisuri Bangsa Musuh Seme]\n\n· Peta dapat disimpan di Weibo\n\n· Dasar tidak bisa berbicara di tahap awal\n\n-----\n\nPutri sah dari keluarga bangsawan Ying Nan itu masuk ke istana pada usia tujuh belas tahun dan menjadi 'sandera.' Ia bersiap menghabiskan hidupnya terkunci di istana, tetapi pada hari ia masuk ke istana, ia mabuk saat membunuh seorang pelukis wanita yang dikenalnya......\n\nIa masuk ke istana pada usia sembilan tahun, menjadi terkenal karena melukis pada usia sepuluh tahun, dan dipuji sebagai jenius oleh kuas tinta serta para literati di seluruh negeri\n\nTapi hanya Ruan Qingzhu yang tahu bahwa pelukis wanita yang memegang kuas itu bertindak seperti penjahat yang hilang, secara terbuka menggambarkan godaan itu sebagai sesuatu yang jelas\n\nNamun wanita bangsawan ini terjerumus ke dalam kekacauan di galeri seni......\n\nAwalnya dia mengira Shi Jiu hanya pelukis istana, tetapi secara tak terduga, dia ternyata adalah \"Pangeran Keenam\" Chen Jin, yang dibesarkan di negara lain\n\nPermaisuri keluarga Meng, yang dibesarkan oleh Marquis Wu, tampak gaib dan cantik, naik ke posisi tersebut pada usia lima belas tahun dan dikenal di istana sebagai \"Permaisuri Kecil Meng\"\n\nDinding istana merah menyala membuatnya menjadi sosok yang bermartabat, lembut, dan tertutup\n\nPada tahun ayahnya meninggal di medan perang, keluarga Meng gugur, dan ia pergi ke medan perang untuk mengambil jenazahnya, namun menemukan penyergapan dari bawah\n\nMelihat dia dipermalukan dan menjadi bahan tertawaan\n\nTak terduga, seorang wanita dari Kerajaan Jing menyelamatkannya, dan tanpa mengetahui namanya, dia buru-buru kembali ke istana\n\nKemudian, di sebuah jamuan resepsi di istana, ia menemukan bahwa penyelamatnya dan Permaisuri Jing adalah orang yang sama......", "06_b/bjTgO"]];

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
const GS: number[] = [6, 1, 2, 1, 6, 6, 1, 3, 6, 6, 4, 6, 1, 0, 6];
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
