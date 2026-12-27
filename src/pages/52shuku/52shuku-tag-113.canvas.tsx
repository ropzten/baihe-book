import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Lintas anime";
const SUMMARY = "Rak tag Lintas anime katalog novel GL 52shuku: 20 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Lintas anime";
const SUB = "20 novel · tag Lintas anime · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Masuk ke dunia novel", "sub": "355 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Lintas dunia cepat", "sub": "273 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Bertani dan membangun hidup", "sub": "201 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Kuliner", "sub": "92 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Setia seperti anjing", "sub": "87 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Siaran langsung", "sub": "60 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Permainan tanpa batas", "sub": "55 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Dunia kerja", "sub": "51 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Intrik istana", "sub": "23 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-113/", "current": true}, {"key": "t114", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Esports", "sub": "17 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Yuri modern · Dunia kerja", "sub": "17 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Identitas rahasia", "sub": "15 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Manis dan dimanja · Kuliner", "sub": "15 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Manis dan dimanja · Melahirkan anak", "sub": "15 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Tukar jiwa", "sub": "11 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Detektif", "sub": "7 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Dunia perempuan berkuasa", "sub": "7 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Masuk ke dunia novel", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Manis dan dimanja · Lintas dunia cepat", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Bertani dan membangun hidup", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Tokoh tumbal", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Kiamat", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Kuliner", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Setia seperti anjing", "Pemalas", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Siaran langsung", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Permainan tanpa batas", "Yuri modern · Rujuk kembali", "Zombie", "Dunia kerja", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Yuri modern · Tokoh utama uke", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Guru dan murid", "Licik di balik senyum", "Yandere", "Era Republik Tiongkok", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Intrik kekuasaan", "Yuri modern · Sistem", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Intrik istana", "Metafisika", "Manis dan dimanja · CEO keluarga kaya", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Lintas anime", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Esports", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Yuri modern · Dunia kerja", "Dibenci semua orang", "Identitas rahasia", "Manis dan dimanja · Kuliner", "Manis dan dimanja · Melahirkan anak", "Kesayangan semua orang", "Fanfiksi Impian Paviliun Merah", "Sentinel dan Guide", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Tukar jiwa", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Ujian kekaisaran", "Bangsa serangga", "Detektif", "Dunia perempuan berkuasa"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Penyihir tidak membutuhkan bantuan", "Sorcerer tidak butuh dukungan", "Qian Men Zao Han", 1, "113", "241014", 1271, 153, "Guru Spicy Gojo menemukan seorang murid di kamarnya yang belum pernah ia temui sebelumnya. Hal pertama yang dikatakan murid itu saat melihatnya adalah, \"Guru, apakah Anda sudah keluar dari gerbang penjara!?\" ”\n\nSaya tidak tahu batas gerbang penjara itu, apa maksudnya?\n\n\"Betul! Guru pedasmu, Gojo, sudah kembali~\"\n\nDengan tanpa malu, dia pura-pura menjadi WTW lain dan mengikuti arus, mendengar banyak spoiler dari para siswa.\n\nAh...... Bunga otak, ya?\n\nCepat singkirkan itu, supaya kamu tidak menakuti murid imutnya.\n\n──\n\nMahasiswa pindahan lain dari perguruan tinggi teknik datang, sangat lemah, tipe yang bahkan tidak bisa membuka tutup botol.\n\nSemua orang: Apakah benar ada penyihir seperti itu? Mereka pasti akan mati di tangan roh terkutuk itu, bukan?\n\nwtw: Mantra Yui-chan adalah tipe support~ Mantra ini menyembuhkan dan meningkatkan status rekan satu tim, serta bisa melemahkan dan mengganggu lawan.\n\nSemua orang: Saya mengerti.\n\nDukungan: Bersembunyi di area aman di belakang rekan tim, memberikan dukungan jarak jauh.\n\nDukungan Yui Takenouchi: berikan beberapa lapisan buff pada dirinya, berikan beberapa debuff pada lawan, lalu maju dengan tusukan pendek.\n\nSemua orang: ???\n\nTunggu, tunggu, apakah ini cara support dimainkan?\n\n[Panduan Penggunaan]\n\n1. Hanya respons mantra, tidak ada kombinasi lain.\n\n2. CP adalah Shoko dari dunia asli, tapi alur utama adalah cerita, dengan sangat sedikit subgaris romantis, terutama di cerita sampingan\n\n3. Saudari ini berasal dari dunia paralel. Setelah menitap Juan'er dari dunia ini, dia akan kembali ke dunia asal!\n\nTag isi: Shonen manga, pertumbuhan, kutukan kembali, ringan, HE, membakar\n\nPerspektif Tokoh utama: Yui Takenouchi (takenouchi_yui) berinteraksi dengan perawat sekolah\n\nRingkasan: Membantu dengan pisau yang diangkat\n\nTema: Orang harus saling percaya", "14_b/bjV2u"], ["[Manusia Gergaji] Jatuh cinta pada Iblis Lapar Ji He", "[Manusia Gergaji Mesin] jatuh cinta pada iblis lapar Kiga", "Hao Xiang Chi Tang", 0, "113", "240521", 522, 13, "[CP ini adalah iblis kelaparan, tema yuri. 】\n\n[Dia sangat cantik, aku ingin memproduksi gandum.] 】\n\n*\n\nSaya punya teman masa kecil yang sering merasa lapar dan memiliki obsesi yang tidak biasa terhadap makanan.\n\nDia punya nafsu makan besar dan bisa makan banyak.\n\nDibandingkan dengannya, nafsu makanku seperti perut burung kecil.\n\nDia sangat ingin mencari tempat penyimpanan makanan dan makan makanan favoritnya.\n\nSebagian besar ingatan saya tentang makanan berkaitan dengannya,\n\nBukan saya berbagi makanan dengannya, tapi melihat dia menikmati makanan yang dia ambil dari saya dengan sikap yang gigih.\n\nKadang-kadang, dia juga mengambil inisiatif untuk berbagi makanan dengan saya,\n\nSaat itu, saya tidak menangis bahagia, terharu olehnya dan akhirnya menghargai persahabatan kami. Sebaliknya, mereka agak gugup, karena kebanyakan dari mereka memiliki motif tersembunyi.\n\n\"Ini untukmu. Biar aku pegang dulu dan tidur sebentar nanti.\"\n\n\"Meminta kamu menjadi pion terlalu sulit bagimu. Jadi kamu tinggal buat quilt-nya, ya? ”\n\nSaya melihat pizza yang dia bawa dan secara naluriah mengira dia mencoba menyuap saya?\n\nTunggu, jelas itu makanan saya?!\n\nTepat saat aku hendak bicara, aku dihentikan oleh pizza yang dibawakan Kihe.\n\n\"Protes tidak sah!\"\n\n“……”\n\nKiga adalah orang terburuk di dunia, tanpa tanding.\n\n＊\n\nKiga memiliki teman baik yang tumbuh bersamanya, Yuka Habuchi.\n\nOrang lain memiliki mata dan rambut seperti madu, dan seluruh tubuhnya berbau makanan. Begitu dia melihatnya, dia memutuskan untuk memperlakukannya seperti makanan humanoid untuk mengisi ulang dan menghilangkan rasa laparnya.\n\nTernyata pilihannya benar.\n\nYuka sangat pandai menghilangkan rasa laparnya; dia tidak hanya membelikan makanan untuknya tapi juga memasaknya. Dia sangat puas.\n\nTapi kepuasannya hanya bertahan sampai Yuka diaku pengakuan oleh orang lain.\n\nEmosi manusia benar-benar menghambatnya.\n\nJika Yuka diambil, dia akan kelaparan selamanya.\n\nJadi, untuk menghindari ini, dia ingin mempertahankan Yuka untuk dirinya sendiri.\n\nTidak ada yang bisa merebut makanan dari iblis yang lapar itu.\n\n*\n\nTag isi: anime crossover, manga shonen, basket hitam, cerita manis, ringan, fanfiction Chainsaw Man, bagian bawah utama\n\nKata kunci: Tokoh utama: Yuka Habuchi┃Tokoh pendukung: Kiga (Iblis Lapar)┃Lainnya:\n\nRingkasan: Secara tidak sengaja menjadi teman masa kecil Iblis Lapar\n\nTema: Aku ingin mengklaimu untuk diriku sendiri", "21_b/bjTGR"], ["[Komik Komprehensif] Warna biru dari keluarga kaya", "[Crossover Anime] Warna biru langit Shoko Ieiri", "Mu Zhong", 0, "113", "230413", 1113, 56, "Matanya berwarna seperti langit yang cerah setelah hujan deras.\n\nDia berkata, \"Tidak ada yang bisa mengambil masa muda Shoko Ieiri lagi.\" ”\n\nCintanya pada Shoko Ieiri selalu setia dan penuh gairah.\n\n┈Panduan Membaca┈\n\nCP: Shoko Ieiri\n\nSaya Ryū Ke Shoko peringatan OOC\n\nPembaruan sesuai keadaan\n\nTag isi: Manga Shonen, cerita manis, pertumbuhan, kutukan kembali", "b/bjOol"], ["[Kompleks] Bagaimana cara melepaskan diri dari cengkeraman iblis yang mendominasi", "[Crossover] Cara melepaskan diri dari cengkeraman iblis pengendali", "Feng De Ling Dang", 1, "113", "230317", 3464, 55, "[Kontrak lily perempuan, pasangan terakhir adalah Miss MQM, novel kacau yang penuh kesenangan dan lucu. Bahkan tanpa membaca aslinya, seharusnya tidak ada kesulitan membaca. Tidak lama, suka konten yang elektrik. Baik cerita utama maupun ekstra sudah lengkap, silakan nikmati.] 】\n\n*\n\nKemampuanku adalah membuat orang terkuat di dunia itu jatuh cinta padaku saat aku hampir mati. Kedengarannya seperti kemampuan yang keren, bukan?\n\nNamun sekarang ada dua masalah.\n\nPertama, kemampuan ini hanya berlaku untuk individu sesama jenis.\n\nKedua, saat ini ada dua wanita yang jatuh cinta padaku: satu adalah Ratu Akar yang bisa menghadapi seribu musuh; Salah satunya disebut Iblis Dominasi yang mengendalikan segalanya.\n\nDan dua wanita ini...... Mereka semua sakit parah dan tidak peduli apa yang saya pikirkan!!\n\nAku memutuskan, aku ingin melarikan diri.\n\nNamun, dunia baru memanggil guruku...... Dia adalah wanita hamil.\n\nAku tak bisa menahan diri untuk memakai topeng rasa sakit—kali ini dia bahkan menjadikanku seorang ayah sejak awal. Bukankah itu agak berlebihan?\n\n***\n\nCatatan:\n\n1. Takdir, Kutukan, dan latar yang berkaitan dengan drama, karena detail utamanya, mungkin mencakup banyak latar pribadi yang tidak masuk akal untuk membenarkan diri, termasuk pengaturan minor 5T5 yang menukar gender di dunia paralel. Jika Anda keberatan, lanjutkan dengan hati-hati.\n\nTag isi: Fantasi, Pertemuan Takdir, Perjalanan Waktu dan Luar Angkasa, Pengembalian Kutukan, Modern, Penerima Utama\n\nKata kunci: Tokoh utama: Lancer, Dominant Demon, Ai Ao Tian ┃Tokoh pendukung: Master berorientasi karier, 99, Gojo (♀)┃Lainnya: Happy House\n\nRingkasan: terjebak di antara Ratu Akar dan Iblis yang Menguasai\n\nTema: Bagaimana memilih antara cinta dan kebebasan, bagaimana mengukur martabat dan kelangsungan hidup", "b/bjNO0"], ["[Komersial] Senjata elektromagnetik berlapis cair milik Ke Xue", "[Crossover Anime] Railgun membran pelindung cair milik Kexue tertentu", "Ting Jian", 0, "113", "220309", 1195, 165, "Detektif SD di SD Teitan sangat aneh.\n\nSetiap kali ada gadis bernama Bee Eater dengan mata berbinar-bintang, sang pembunuh langsung mengungkap semua hal buruk yang telah mereka lakukan dalam hidupnya, mulai dari kasus pembunuhan hingga menarik antrian gadis kecil itu di taman kanak-kanak.\n\nMereka tidak diberi kesempatan untuk tampil sebagai detektif, dan margin bisnis Maori Detective Agency hampir runtuh.\n\nDrone korporat di pabrik penyulingan juga sangat aneh.\n\nMengapa target pembunuhan baru-baru ini begitu sulit?\n\nMeskipun Akahoshi, penembak jitu, mengarahkan ke kepala Misaka, peluru-peluru itu selalu entah kenapa menyimpang dari jalur.\n\nZhenshu yang membawa misi mengosongkan tujuh magazin tapi tetap tidak bisa membunuh siapa pun; satu-satunya yang tersisa adalah menyemprotkan sembarangan dari ruang kayu mesin berat itu.\n\nIni terlalu aneh!\n\nSampai faksi Merah dan Hitam menyaksikan mereka bekerja sama untuk meledakkan sebuah gedung di Yokohama, menerbangkan gedung dan pengguna kemampuan bersama-sama.\n\n—Itu tidak terlalu seperti Ko.\n\n*\n\nRailgun Tahan Cairan\n\nIni adalah kombinasi antara 'Railgun' dan 'penguasaan psikologis.'\n\n————\n\n*Artikel rehabilitasi langsung\n\n*CP Shokuhachi Misaki x Misaka Mikoto (Hachi, Koto, dan Bee dapat dibalik dan tidak dapat dibongkar)\n\nTag isi: Crossover Anime, Cerita Feel-Good, Fumino Conan\n\nKata kunci: Tokoh utama: Shokuhou Misaki; Mikoto Misaka ┃ Tokoh pendukung: Pabrik bir; Perusahaan Transportasi Pelabuhan ┃ Lainnya: Wenye; Super cannon\n\nRingkasan: Penguasaan psikologis + railgun = yyds\n\nTema: Perasaan gadis yang murni dan indah", "b/h7Jw"], ["(Fanfic Onmyoji) Anda memiliki semua SSR yang saya inginkan", "(Fanfiksi Onmyoji) Kamu punya semua SSR yang aku mau", "Yi Qing Ruo", 0, "113", "190225", 3103, 65, "Pada hari pertamanya dalam pertandingan, Ouqi menarik Kapten Tim Makanan Anjing Afrika dan SSR di antara SR—Guhuo Bird.\n\nDia tampaknya sudah memprediksi daya tarik SSR tanpa henti, naik level dan melawan monster, menjadi raja yang beruntung, mencapai puncak hidupnya. Hanya memikirkannya saja membuatnya sedikit bersemangat!\n\nLalu—\n\nKelinci Gunung, Kupu-kupu, Anak Laki-laki, Rakun, Rakun, Ringan, Kunang-kunang, Kappa, Sembilan Kehidupan, Keluarga Kucing Jumping;\n\nHakim Qing Ji adalah utusan hantu, iblis dewa anjing mengikat zither dan pengantin baru......\n\nOnmyoji bernama \"Ouqi\" berlari liar di jalur para non-kepala suku, perlahan semakin jauh, tak mampu mundur.\n\nSampai dia bertemu dengan seorang ...... bernama \"Zhenfei\" Kakak.\n\nNama-nama dan sebagainya, semuanya adalah TAT palsu\n\nJarak terbesar di dunia bukanlah jarak antara hidup dan mati, juga bukan karena aku mencintaimu tanpa mengetahui,\n\nTapi di game yang sama, kamu yang beruntung, bukan aku yang salah.\n\nFanfiction Onmyoji, beberapa CP, menggoda perempuan atau pacar dengan bebas. Jika kamu tidak suka malaikat kecil dari CP ini, tolong abaikan saja.\n\nMeskipun diberi label yuri, beberapa karakter BL akan muncul, jadi jika kamu tidak ingin makan, lewati saja.\n\nSaat ini, selain Tokoh Utama, CP yang dikonfirmasi meliputi:\n\nQing Xingdeng X Enma; Firefly X Jue; Jumping Sister X Nine-Life Cat; Kelinci Gunung X Meng Po; Seimei Hitam X Seimei Putih; Iblis membuat iblis hitam X iblis menggunakan putih\n\nLebih banyak lagi akan ditambahkan di masa depan...... Malaikat kecil bisa meninggalkan pesan untuk memesan.\n\nTag isi: Pasangan yang Cocok di Surga, Game, Game Online, Cerita Manis\n\nKata kunci: Tokoh utama: Ouqi, Zhen Fei ┃ Tokoh pendukung: Segala macam shikigami aneh ┃ Lainnya: Fanfiction Onmyoji, cerita manis", "huc9"], ["(fanfiksi Onmyoji) Putri Vampir ingin membunuhmu", "(Fanfiksi Onmyoji) Putri vampir ingin membunuhmu", "010010110", 0, "113", "180213", 1020, 24, "Seorang putri vampir yang membunuh siapa pun yang dilihatnya\n\nSetelah menemukan Putri Kaguya,\n\nTerkejut menyadari bahwa sosok yang begitu luar biasa dan menakjubkan ada di dunia ini\n\nLalu dia berusaha keras menahan ceritanya sendiri.\n\nTag isi: Fantasi, Sihir, Sebuah Twist of Fate\n\nKata kunci: Tokoh utama: Putri Vampir ┃ Tokoh pendukung: Kaguya, Kaguya, See Kaguya Again, Kaguya ┃ Lainnya:", "23245"], ["[Komik Komprehensif] Akibat perjalanan waktu", "[Crossover Anime] Dampak Perjalanan Waktu", "Qing Shui Qian Qian", 0, "113.45.133", "170903", 5976, 65, "Bagi Lin Mo, transmigrasi bukanlah sesuatu yang menakutkan; yang menakutkan adalah efek sampingnya...... Mereka.\n\nCatatan:\n\n1. Cerita ini melanjutkan gaya khas Su Bailei, tanpa logika dan kedalaman, hanya untuk bersenang-senang.\n\n2. Karena Grace Split telah didamaikan, akhir cerita ini masih belum ditentukan.\n\n3. IQ Qianqian belum pernah online, jadi mereka yang berharap akan hal itu harus masuk dengan hati-hati.", "14742"], ["Kami hanya mencintaimu", "Kami benar-benar mencintaimu", "Qing Shui Qian Qian", 0, "113", "170903", 8089, 282, "[Sinopsis]\n\n[fly][Selesai JJVIP11 1 Total Klik: 776328 Total Ulasan: 4548 Saat Ini Favorit: 3994 Poin Artikel: 90.553.968][/fly]\n\nDia acuh tak acuh dan jauh, bahkan kematian pun tidak menggerakkannya\n\nBepergian ke dunia lain demi dunia lain, dia masih tidak ingin peduli\n\nTapi mereka tetap bertahan, hanya untuk memberi sedikit ruang di hati dinginnya. Dia tidak mengerti mengapa orang-orang sombong dan sombong ini ingin tetap di sisinya, tapi mereka berkata, \"Kami hanya mencintaimu!\" ”\n\nGame crossover anime NP, tidak ada pilihan—terlalu banyak pria tampan, dan semua orang punya cinta. Jika kamu tidak bisa melepaskan, kamu cukup memperbaruinya setiap hari dan tidak akan meninggalkan kipas\n\nTag isi: Anime Komprehensif, Pangeran Tenis, Dewa Kematian, Pemburu", "14741"], ["Preman munafik", 0, "Zui Yin Zhang Ge", 0, "113", "170903", 2834, 81, "Bajak laut Nordik tradisional menyeberang ke One Piece.\n\nIni adalah kisah seorang bangsawan nakal dan murid bernama Andrew, yang menimbulkan masalah di dunia bajak laut.\n\nCP: Paman Eagle.\n\nArtikel ini adalah karya asli dari Tokoh utama, pseudo? Kultivasi, benarkah? Terlibat dalam Esai; Palsu? Ji Qíng, benarkah? Gairah; Palsu? Serius, serius? Aksen sekolah menengah.\n\nCerita ini tidak akan melibatkan banyak drama orisinal, hanya borderline.\n\nCerita ini tidak menampilkan bajak laut Tokoh utama; alur utama adalah tentang era Roger. Tag isi: One Piece, Perjalanan Waktu, Momen Ajaib", "14729"], ["Sungguh tahun yang keren untuk mendapatkan salinannya", "Seorang petani dungeon yang sangat mencolok", "Zui Yin Zhang Ge", 1, "3.113", "170903", 3251, 141, "Pasang salinan buku catatan anak muda yang berwajah sopan itu.\n\nPermainan online holografik, di mana peralatan makan dipicu oleh terpeleset.\n\nIni adalah kisah tentang seorang pembunuh tragis yang berusaha memperbaiki data yang sudah diinisialisasi.\n\n-------------------------------------------------------------------------------- berlatar abad ke-26, Tokoh utama tidak mengetahui anime-anime ini.\n\nAda pengaturan frustrasi, rincian karakter, bug, dan spoiler.\n\nRoast dan drama serius: silver sialan, HP di sana, hunter di sana, bagian bajak laut di sana, termasuk eksorsisme.\n\nTag isi: Crossover anime", "14728"], ["Fujoshi! Ya Tuhan! Raja Iblis!", "Fudanshi! Ya Tuhan! Raja Iblis!", "San Qian Liu Li", 0, "113.115", "170826", 3816, 80, "Shibuya bagus, Harajuku buruk...", "14499"], ["Kenapa semua muridku duduk di kelas dua sekolah menengah!", "Sial, murid-muridku semua chuunibyou!", "San Qian Liu Li", 1, "113", "170826", 2361, 137, "Catatan:\n\nSuatu hari, seorang guru wali kelas dari Kelas 7, Kelas 3 di SMP ●Di turun dari langit.\n\nSalah satu karya siswa: Shinichi: Merujuk pada noda yang tersisa di fèng, makan kari di pagi hari; Rambutnya baru saja diikat, dia memakai pakaian baru, tapi sepatu dan tasnya dari setahun lalu, jadi keuangannya tidak nyaman sekarang; Warna pakaian dan sepatu tidak cocok, jadi rasa modenya kurang bagus, jadi saya mungkin jarang membaca majalah mode......\n\nSiswa Dua, Hibari ● Mi: Hewan pemakan kasar.\n\nMurid 3 ● Ichigo Saki: Sangat membosankan.\n\nSiswa No. 4: Kuil Keiji●: Selera benar-benar tidak mewah.\n\nMurid 5, 6, 7: Dada guru ini jauh lebih kecil daripada Yuno Agatsuma!\n\nWakil Wali Kelas: ...... Staf penuh waktu, tolong hibur saya, tolong elus saya, tolong bersikap lembut dan dukung saya! [Apa yang sebenarnya terjadi dengan para siswa di Nima ini? Jepang tidak punya hari esok, balik meja.]\n\nps: Dikatakan bahwa setiap siswa adalah sadis di kehidupan masa lalu mereka, dan setiap guru adalah masokis di kehidupan sebelumnya.\n\nPPS: Anda mengerti...... Mencintaimu adalah alasan tidak ada kamu =w=\n\nCerita ini bukan NP, 1v1, penggemar QÍN murni, harap baca dengan percaya diri~\n\nPara pembaca yang terhormat, artikel ini akan menjadi VIP pada hari Rabu, tanggal 9, dengan tiga pembaruan pada hari itu. Tolong dukung saya, saya akan bekerja lebih keras lagi. Reproduksi dilarang~.\n\nKolom Liuli—setelah saya menandainya, semua orang akan diberi tahu saat saya memulai cerita baru. Jika Anda suka gaya menulis saya, silakan ambil satu!", "14489"], ["[Komprehensif] Menakutkan sampai mati", "[Crossover] Itu menakutkan", "Ling Luo Cheng Ni", 1, "12.113", "170821", 5212, 200, "[Selamat datang di versi beta 'Scary to Death'. Di dunia game yang luar biasa dan seru ini, Anda akan mengalami pengalaman yang benar-benar luar biasa.] Ini adalah game yang menguji keberanian dan kecerdasanmu, menampilkan pesona pribadimu dengan sempurna. 】\n\nDengan demikian, Tan Su memulai perjalanan permainan yang akan menguji kemampuan reaksi dan kecerdasan orang secara ekstrem. Semua pemain adalah lawan; hanya mereka yang berada di puncak yang bisa kembali ke kenyataan.\n\n\"Saat itu, kita belum dekat, dan aku tidak bermaksud menjebakmu. Bagaimana kalau beri aku kesempatan? ”\n\n\"Pergi sana.\"\n\n“…… Baiklah. ”\n\n1. Artikel ini mengumpulkan film horor, dengan fokus utama pada drama dengan narasi sekunder; sebagian besar poin plot novel asli bersifat dangkal.\n\n2. Ada CP, dan pemeran utama pria adalah orang unik yang unik. Pemeran utama pria dan wanita sangat cerdas, dan mereka saling mencintai serta membenci.\n\n3. Meskipun saya tidak menganggap cerita saya menakutkan...... Namun, terutama bagi pembaca yang pemalu, mohon cari tempat yang cerah atau ramai di siang hari untuk membaca~\n\nTag isi: Sistem horor serial TV Inggris dan Amerika\n\nKata kunci: Tokoh utama: Tan Su, Xiao Rui ┃ Tokoh pendukung: banyak ┃ Lainnya: crossover horror, sistem, drama, dan kualitas\n\n[Ulasan Editor Jinjiang]\n\nTan Su secara tak terduga masuk ke dalam permainan bernama \"Scary to Death,\" sebuah permainan yang menguji kekuatan fisik, kecerdasan, dan keberanian—setiap sub-dunia adalah dunia menakutkan yang dihantui oleh hantu! Mengandalkan kemampuannya sendiri, hidup Tan Su tidak terlalu sulit, tapi dia kebetulan bertemu Xiao Rui, yang menggabungkan rekan setim yang seperti dewa dan tidak berguna menjadi satu! Tolong berani bawa bencana pada dirimu sendiri, tapi jangan libatkan dia ke dalamnya, oke! Bahasa dalam cerita ini halus, menggabungkan sensasi dan humor, mendorong tokoh pria dan wanita mencapai puncak kehidupan mereka di tengah hubungan cinta-benci mereka.", "14140"], ["Menyamar", "Topeng", "Nan Ye Lin Er", 0, "113", "170806", 996, 12, "Di pesta topeng, kesedihan dan kebahagiaan hanya berjarak satu langkah.\n\nLewat, berputar-putar. Kenangan disebarkan dengan kecanggungan dan manis muda yang berkilauan.\n\nItu hanyalah sandiwara bagi Qing Chun.\n\nTag isi: Bunga, hujan, pasangan cinta-benci\n\nKata kunci: Tokoh utama: Okita Sogo Kagura ┃ Tokoh pendukung: Sakata Gintoki, Hijikata Toshizo ┃ Lainnya:", "12740"], ["Hp kamu milikku", "HP, kamu milikku", "Xue Ye Meng Hui", 0, "113.46.54", "170806", 2685, 23, "Dia ingin menyeberangi ruang angkasa tapi tidak menyangka akan tiba puluhan tahun kemudian.\n\nDunia ini memiliki versi dirinya yang lain, membuatnya sadar bahwa ia telah tiba di dunia paralel.\n\nTag isi: HP Masa Lalu dan Masa Kini Anime Komprehensif Kelahiran\n\nKata kunci: Tokoh utama: Teoli Mavolo Riddle ┃ Tokoh pendukung: HP crowd, transmigrating crowd, reborn group ┃ Lainnya:", "12711"], ["Kamu adalah satu-satunya milikku, aku milikmu", "Kamu satu-satunya, dan aku satu-satunya untukmu", "Lan Yue Yue", 0, "113.46.54", "170803", 2552, 19, "\"Youli, playboy!\"\n\n\"Keuntungan, kenapa?\"\n\n\"Pauloff, kau akan selalu menjadi satu-satunya bagiku!\"\n\nTag isi: Anime komprehensif Qíng You Duzhong, pasangan sempurna, memiliki anak\n\nKata kunci: Tokoh utama: Shibuya Yuri, Paul Fram ┃ Tokoh pendukung: Konrad, Sara, Maya, Junda, dan serangkaian lainnya ┃ Lainnya: sihir, perjalanan waktu", "12532"], ["Grup Keluarga dan Teman yang Tak Terkalahkan", "Kelompok teman dan keluarga yang tak terkalahkan dalam anime crossover", "Wang Que De You[Wan Jie+Fan Wai]", 1, "113.54", "170720", 6081, 162, "\"Mu Ze, kamu benar-benar pergi ke kelas dan tidur.\"\n\n\"Ah, yaw...... Kalau Kuroro tidak menarikku ke mahjong tadi malam, aku tidak akan mengantuk. ”\n\n\"Mu Ze, kamu gagal ujian lagi.\"\n\n\"Hah?\" Aku lulus Ujian Chunin. ”\n\n\"Nak, aku dengar gadis kecil di sebelah rumah bilang kamu naksir kecantikan kampus sekolahmu?\"\n\n\"Bu, bagaimana bisa? Anakmu selalu hanya populer di kalangan pria.\"\n\nMu Ze menatap tatapan gila yang jelas di sekitarnya dan menghela napas tak berdaya. Lain kali, dia harus cukup tidur dan sama sekali tidak mengatakan yang sebenarnya lagi.\n\nDiam-diam bersembunyi di samping untuk mengirim pesan.\n\n[Kuroro, aku tidak lulus pelajaran bahasa Inggris. Aku datang malam ini untuk menemuinya dan membantuku mengajarmu.] 】\n\n[Pergi cari Yohji Miyazaki. 】\n\n[Dia sibuk melatih naga hitam, dan Hades hanya berbicara bahasa para dewa Yunani kuno. Tolong, tolong.] Untuk uang jajanku, aku ingin membantu saudaraku. 】\n\nIni adalah cerita 1 lawan satu, pasangan, dan sisanya semua teman. Itulah mengapa disebut kelompok teman dan keluarga. P.S. Kali ini, CP bukan pemimpinnya~\n\nTag isi: Anime Komprehensif, Umum, Waktu dan Ruang\n\nKata kunci: Tokoh utama: Mu Ze ┃ Tokoh pendukung: Mo Yan'an, Sesshomaru, Sasuke, Hades, Kuroro, dan seterusnya...... ┃ Lainnya: Anime komprehensif, novel komprehensif, perjalanan waktu\n\nUlasan Editor Jinjiang:\n\nTubuhnya dibawa ke dunia Naruto oleh ponsel yang \"dimodifikasi\" oleh meteor. Setelah berusia 8 tahun, ia ditugaskan untuk bersekolah di akademi ninja.\n\nDan ketika Muze akhirnya beradaptasi untuk bertahan hidup dan berjuang untuk masa depan bersama Naruto, Sasuke, dan Neji,\n\nTiba-tiba, dia kembali ke era modern, dan yang lebih aneh lagi, ponsel super-nya menerima pesan teks dari Sasuke!\n\nApa rahasia yang ada di ponsel yang dimodifikasi ini? Dan ke dunia mana Tokoh Utama akan dituju?\n\nPenulis menggunakan penulisan yang halus untuk memadukan beberapa komik, alami dan tidak canggung. Konsep artikel ini baru dan unik,\n\nKonsep menggunakan \"telepon\" yang dimodifikasi sebagai alat untuk menyeberang sangat menarik,\n\nProses \"eksplorasi\" transmigrasi melalui perjalanan waktu bahkan lebih imajinatif, dengan karakter dalam \"Kelompok Teman dan Keluarga\" mencapai titik yang lucu.\n\nTokoh utama Muze juga menambahkan tawa tak terhitung jumlahnya dengan nada uniknya.", "11711"], ["Kalau nakal lagi, biar ibumu yang menghajarmu [lintas karya]", "Tahan lagi, suruh ibumu memukulmu [crossover]", "Xie Yan Xie Yu", 0, "113", "160830", 4189, 167, "[Sistem Pengasuhan Anak Nakal Jinjiang] Pertanyaan Onboarding: Jika suatu hari kamu dipilih untuk bepergian menjadi ibu dari anak nakal dari dunia lain, apa yang akan kamu pilih?\n\n[Xia Xiyan, dibunuh anak nakal]: Menghadapi anak nakal, aku memilih untuk menjadi gelap!\n\nSingkatnya: seorang wanita yang dibunuh oleh anak-anak nakal, yang bertransmigrasi menjadi ibu dari berbagai anak nakal, dan dengan rasa kesal, melatih anak-anak itu dengan cara kreatif.\n\nTokoh utama wanita ingin berteriak setiap hari →_→#Lepaskan anak nakal itu, biarkan aku yang urus dia# dan #I pikir kamu tidak seharusnya memanggilku pembuat masalah, kamu harus memukulnya#\n\nTag isi: Transmigrasi Cepat, Drama Inggris dan Amerika, Drama Jepang dan Korea, Infinite Stream\n\nKata kunci: Tokoh utama: Xia Xiyan (Dao Mingfeng, Lin Shiyin, ┃ Tokoh pendukung: Murong Fu, Dao Ming Si, Long Xiaoyun, Gong Jiu, Jia Baoyu, Sirius, Loki, dan anak-anak nakal lainnya...... ┃ Lainnya: Demi-Dewa dan Semi-Iblis, Taman Meteor, Mimpi Kamar Merah: Belati Terbang Li Kecil, Legenda Lu Xiaofeng, Harry Potter, Thor\n\nUlasan Editor Gold Medal:\n\nAnak nakal itu setara dengan senjata besar yang mematikan—sebuah persamaan universal. Xia Xiyan, yang pernah dibunuh oleh anak nakal di kehidupan sebelumnya dan kini terikat oleh \"Sistem Orang Tua Anak Nakal,\" mulai mengajari anak-anak nakal, membuat semua sifat \"beruang\" mereka berlutut dan menyanyikan \"conquer!\"\n\nCerita mengalir lancar, dengan latar yang segar dan tempo yang ketat. Tokoh utama perempuan menghadapi perilaku anak-anak nakal dan menggunakan berbagai metode pengasuhan yang penuh warna. Alur ceritanya penuh warna dan berlapis.\n\nLampiran: [Karya ini berasal dari internet, saya tidak bertanggung jawab] Hak cipta milik penulis asli!", "2445"], ["Sang putri lintas anime", "Putri Zongman", "Yue Xia Die Ying", 0, "1.113.97", "160508", 7020, 99, "Ringkasan isi] Tokoh utama artikel ini jahat, tidak baik, dan bahkan sedikit jahat.", "1659"]];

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
const GS: number[] = [3, 6, 6, 3, 6, 3, 3, 3, 3, 3, 3, 3, 3, 3, 1, 3, 3, 3, 3, 3];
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
