import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Detektif";
const SUMMARY = "Rak tag Detektif katalog novel GL 52shuku: 7 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Detektif";
const SUB = "7 novel · tag Detektif · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Masuk ke dunia novel", "sub": "355 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Lintas dunia cepat", "sub": "273 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Bertani dan membangun hidup", "sub": "201 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Kuliner", "sub": "92 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Setia seperti anjing", "sub": "87 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Siaran langsung", "sub": "60 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Permainan tanpa batas", "sub": "55 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Dunia kerja", "sub": "51 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Intrik istana", "sub": "23 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Esports", "sub": "17 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Yuri modern · Dunia kerja", "sub": "17 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Identitas rahasia", "sub": "15 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Manis dan dimanja · Kuliner", "sub": "15 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Manis dan dimanja · Melahirkan anak", "sub": "15 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Tukar jiwa", "sub": "11 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Detektif", "sub": "7 novel", "url": "/52shuku/52shuku-tag-141/", "current": true}, {"key": "t142", "title": "Dunia perempuan berkuasa", "sub": "7 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Masuk ke dunia novel", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Manis dan dimanja · Lintas dunia cepat", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Bertani dan membangun hidup", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Tokoh tumbal", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Kiamat", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Kuliner", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Setia seperti anjing", "Pemalas", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Siaran langsung", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Permainan tanpa batas", "Yuri modern · Rujuk kembali", "Zombie", "Dunia kerja", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Yuri modern · Tokoh utama uke", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Guru dan murid", "Licik di balik senyum", "Yandere", "Era Republik Tiongkok", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Intrik kekuasaan", "Yuri modern · Sistem", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Intrik istana", "Metafisika", "Manis dan dimanja · CEO keluarga kaya", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Lintas anime", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Esports", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Yuri modern · Dunia kerja", "Dibenci semua orang", "Identitas rahasia", "Manis dan dimanja · Kuliner", "Manis dan dimanja · Melahirkan anak", "Kesayangan semua orang", "Fanfiksi Impian Paviliun Merah", "Sentinel dan Guide", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Tukar jiwa", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Ujian kekaisaran", "Bangsa serangga", "Detektif", "Dunia perempuan berkuasa"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Bukti yang mematikan", "Bukti fatal", "Di Shan Qian", 0, "107.141.19.58", "250323", 564, 55, "Buku ini didedikasikan khusus untuk mereka yang memburu rangkaian pembunuh. — \"Profil Psikologis Kriminal Geografi\"\n\n\"Cinta yang dalam tidak bertahan lama.\" Di antara begitu banyak kasus bunuh diri yang melibatkan cinta, saya benar-benar satu-satunya yang meninggal di sini. ”\n\n\"Tapi kita akan bertemu lagi suatu saat nanti.\"\n\n*Kelahiran ganda kembali, serangan bersama, novel misteri kampus 1V1\n\nSeorang dokter forensik yang moody, mudah marah, dan berwajah dingin * seorang psikografer kriminal yang penakut dan liar\n\nTag isi: Strong Qiang, Masa Lalu dan Sekarang, Ketegangan dan Misteri, Kampus, Drama Serius\n\nPerspektif Tokoh utama: Du Sheath, bilah tipis", "23_b/bjYiY"], ["Misteri kota kecil", "Misteri kota", "Ye Luo", 0, "141.9", "250314", 648, 60, "[Detektif Suspense + Penalaran Klasik + Perbedaan Usia + Kuat + 1V1 + HE]\n\n[Kisah tentang bintang film wanita setengah pensiun dan detektif wanita dari unit pembunuhan yang bekerja sama memecahkan sebuah kasus]\n\n[Aktor wanita bijak dan licik Song Yuxi VS Inspektur wanita jujur dan penuh gairah Yuan Yuan]\n\n[Latar belakang pernikahan sesama jenis · Karakter wanita utama]\n\n***\n\n[White Dew malam ini]\n\nDi sebuah kota pesisir yang indah, dua pembunuhan mengejutkan terjadi berturut-turut, dengan korban adalah seorang bintang film pria populer dan taipan hotel.\n\n***\n\nAktris Terbaik Golden Oslam Song Yuxi dikhianati oleh aktor muda dan dikhianati oleh agennya, terlibat dalam skandal emosional dan skandal pajak. Dalam semalam, dia jatuh dari anak yang dimanja menjadi pion modal yang dibuang, dibenci seluruh internet, dan menjadi korban pelecehan online yang luas.\n\nDengan perawatan bibi desainernya, Song Yuxi telah menyamar dan bersembunyi di Queen Town selama periode ini, menjalani kehidupan damai dengan menyaksikan awan bergulir dan diam-diam menunggu musim semi mekar.\n\nQuinn Town adalah sebuah kota kecil di bawah yurisdiksi Pelabuhan H, didukung oleh air terjun, terisolasi dari dunia luar, dengan kebiasaan lokal yang tampak sederhana dan jujur.\n\nDi kota itu berdiri pohon Bodhi berusia seribu tahun, dihormati oleh penduduk sebagai dewa dan disebut \"Pohon Bogong.\" Di samping pohon itu berdiri sebuah altar yang didedikasikan untuk Bogong.\n\nSeorang taipan hotel lokal pulang bersama keluarga dan teman-teman untuk liburan, mengkhianati seorang pria muda yang bepergian bersamanya sebagai pacar Mei-Desember; Pada saat yang sama, taipan tersebut membawa rencana pengembangan resor.\n\nDalam rencana tersebut, taipan akan mengepung pohon pakung di dalam resor, mengisolasinya dari penduduk desa; Selain itu, rencana taipan untuk menggulingkan altar Bogong sama saja dengan mengganggu kedamaian Pohon Bogong, memicu aksi di antara warga kota, dan menyebabkan seluruh kota menjadi kacau balau.\n\nSementara itu, para pengusaha taipan masing-masing menyimpan agenda mereka sendiri dan memiliki konflik yang tak terselesaikan dengannya.\n\nTak lama kemudian, adik laki-lakinya meninggal secara brutal akibat insiden penusukan dari belakang, dan jenazahnya digantung di \"Pohon Bogong,\" menyebabkan kepanikan di kalangan penduduk Quinn Town dan seluruh penduduk menjadi tentara.\n\nInspektur Yuen Yuan dan rekannya dari Unit Pembunuhan Kepolisian Pelabuhan H mengambil alih penyelidikan. Mengingat konflik online yang panas antara Song Yuxi dan pengkhianatan seorang junior, polisi menduga Song Yuxi adalah pelakunya.\n\nYang tak bersalah tetap suci, dan Song Yuxi dibebaskan. Namun, Song Yu-hee tidak sepenuhnya dibebaskan dari dugaan pembunuhan; Yuan Yuan memintanya untuk tinggal di kota kecil itu sampai penyelidikan selesai sebelum pergi.\n\nSong Yuxi, takut media akan mengejarnya, menolak tinggal di kota, yang menyebabkan konflik antara keduanya.\n\nAkhirnya, melalui mediasi bibi desainernya, Song Yuxi setuju untuk tinggal di kota, asalkan Yuan Yuan mengizinkannya ikut serta dalam penyelidikan.\n\nDengan demikian, sepasang rival menjadi mitra detektif!\n\nSementara itu, arus bawah mulai tumbuh di Queentown, dan pembunuhan itu masih terus terjadi......\n\nTag isi: Elit industri, cinta dan kebencian, sejarah alternatif modern, ringan, IQ tinggi, novel episodik\n\nTokoh utama: Song Yuxi, Yuan Yuan; Pendukung Tokh: Gu Yuning, Yun You, Chumana; Lainnya: penalaran klasik\n\nRingkasan: Di bawah matahari, kabut menghilang!\n\nTema: Perbuatan baik dihargai, perbuatan jahat dihukum; Bukan berarti saya tidak akan melaporkannya, tapi saatnya belum tiba!", "14_b/bjYbB"], ["Sebelum fajar [investigasi kriminal]", "Sebelum fajar [Investigasi Kriminal]", "He Dong Nan Feng La", 1, "5.141.116", "241030", 1108, 191, "Song Yuncen dan Gu Qingyue masing-masing sudah tiga kali kunjungan terpisah: sekali di sekolah dasar mereka sendiri, sekali setelah ujian masuk perguruan tinggi, dan sekali lagi... Semua orang bilang dia sudah mati...\n\nSelama periode itu, dia merasa seolah-olah kehilangan jiwanya, sampai jauh kemudian, ketika dia menatap lagi wanita di depannya, yang terasa familiar sekaligus aneh. Wanita itu penuh luka, menyeret tubuhnya yang kelelahan, dan meneriakkan nama yang membuatnya menggigil di seluruh tubuh...\n\n\"Yun Cen...\"\n\nAir mata mengalir di wajah Wakil Kapten Song saat dia memeluk orang itu dengan lembut. Mata wanita itu sedikit gemetar, \"Aku merindukanmu...\" Aku takut...\"\n\n\"Aku tidak takut lagi, Qingyue...\" \"Jangan takut lagi, jangan berpisah lagi...\"\n\nKehadiran samar orang di pelukannya membuatnya merasakan ketakutan yang nyata.\n\n\"Jangan tinggalkan aku...\" Boleh? ”\n\nKabut di cakrawala menghilang, dan matahari fajar menembus sinar pertama di bumi. Gu Qingyue menatap lingkaran cahaya itu...\n\n\"Sudah fajar...\"\n\n*\n\nMeskipun kegelapan tak terbatas, cahayanya tetap bersinar terang. Sebelum fajar, itu adalah kami; sebelum orang biasa, itu adalah kami.\n\n\"Qingyue, menurutmu apa arti seragam polisi itu?\"\n\n\"Rasa tanggung jawab, semacam warisan, semacam iman.\"\n\n\"Pemeriksaan jejak, pengambilan sidik jari—ke mana pun kau pergi, aku bisa menemukanmu. Tapi aku hanya ingin berada di sisimu. —Song Yuncen\n\n\"Seragam militer berarti tidak ada pengkhianatan terhadap negara, seragam polisi tidak akan mengecewakan rakyat, gaun pengantin tidak lagi mengecewakanmu\" — Gu Qingyue\n\nMengucapkan perisai emas dengan diri sendiri, membangkitkan roh dengan hati.\n\nDi awal cerita, berbagai orang muncul di hadapan kita, masing-masing dengan mimpi mereka sendiri.\n\nDi akhir cerita, berbagai orang dengan tujuan yang sama bersembunyi di sekitar kita.\n\n*\n\n\"Gu Qingyue, damai dan sukacita!\"\n\n\"Song Yuncen, aku mencintaimu.\"\n\n*\n\n\"Tingting!\"\n\n\"Pelan-pelan, Yisi.\"\n\n*\n\n\"Bolehkah aku memanggilmu A-Nian?\"\n\n\"Ada apa, Aqing?\"\n\n*\n\n\"Pertama, semoga tanah air kita makmur dan kuat; kedua, semoga rakyat kita sehat; ketiga, semoga keluarga kita aman; keempat, semoga kita pulang dengan kehormatan.\"\n\n*\n\n\"Apakah ini sepadan?\"\n\n\"Layak!\"\n\nMimpi masa muda dibangun hari ini, dan darah ditumpahkan di medan perang. Anda bertanya apa harapan hati saya: perdamaian dan kemakmuran bagi negara dan rakyat sudah cukup!\n\nCatatan Bacaan:\n\n1. Penulis adalah siswa SMA, dan pembaruan hanya terjadi saat liburan.\n\n2. Sisa artikel ini tumpang tindih dengan buku pertama, 'Before Dawn.' Anda juga bisa mengklik buku pertama lebih banyak.\n\n3. Penulis kadang kehilangan kesabaran, mohon maaf saya.\n\nCatatan penulis:\n\nWB: Tenggara telah berubah menjadi barat laut\n\n1. Perpisahan setelah ujian masuk perguruan tinggi tidak salah bagi keduanya; tidak ada kesalahpahaman.\n\n2. Kehidupan kampus awal mungkin agak intens, tapi cobalah untuk mempercepat acara besar.\n\n3. Jika ada bagian yang ditulis dengan buruk, mohon maafkan saya, jangan mengkritik.\n\n4. Semua orang juga dapat menghubungi ahli untuk berkomunikasi; balasan tersedia setiap malam.\n\nTag isi: Kekuatan Kuat, Cinta yang Setia, Romansa Seragam, Misteri Suspense, Drama Serius\n\nTokoh utama: Gu Qingyue, Song Yuncen ┃ Tokoh pendukung: Ling Muqing, Ye Chu, Yu Tingting, Su Yisi, Qin Nianling ┃ Lainnya:\n\nRingkasan: Untuk negara, untuk keluarga, untuk rakyat, untuk Anda\n\nTema: Chaos akan dibelah oleh kami", "30_b/bjVGX"], ["Pekerjaan seorang janda perempuan", "Koroner wanita ditunjuk sebagai asisten", "Qing Jun Mo Xiao", 0, "141.91.41", "240713", 5818, 634, "Salah satunya adalah lulusan perguruan tinggi baru yang lahir dalam keluarga dokter forensik, dan yang lainnya adalah wanita tua dari keluarga petani skala kecil.\n\nWu Wei, seorang lulusan baru modern, secara tidak sengaja melakukan perjalanan ke waktu dan ruang yang tidak pernah tercatat dalam peradaban Blue Star saat menjelajahi bangunan bawah air kuno. Belum mengenal tempat itu, ia memilih melarikan diri dari musim dingin di kamar mayat kosong dan menunggu hingga musim semi tahun depan untuk menemukan jalan kembali ke era modern, hanya untuk bertemu dengan seorang sulaman muda yang terpaksa memisahkan keluarganya.\n\nPembuat sulam, yang diberi nama Liu, adalah yang ketiga dalam urutan kelahiran dan tidak memiliki nama pemberian. Tetangga memanggilnya \"San Niang\" karena dia mahir menjahit. Setelah dewasa, dia dijuluki \"Wanita Sulaman.\"\n\nMaster Wu dari toko sutra mengagumi keahlian penyulam itu dan menawarkan hadiah pertunangan, dengan niat menikahkannya dengan putra bungsu yang sakit. Pada malam sebelum pernikahan, Tuan Muda Wu meninggal karena sakit, dan beberapa hari kemudian, ayah penyulam itu juga meninggal. Sejak saat itu, pembuat sulaman itu dikenal di seluruh lingkungan sebagai \"jinx\" dan \"dewa pintu.\" Tidak ada yang berani membeli sulaman itu lagi. Dia dipisahkan secara paksa dari keluarganya dan pindah ke rumah tua yang reyot di sebelah perkebunan amal pada musim dingin yang dingin.\n\nSang pembuat sulam tidak pernah membayangkan dia akan berpasangan dengan wanita asing.\n\nWu Wei tidak pernah membayangkan bahwa dia akan tiba-tiba melakukan perjalanan waktu dan terlibat dalam satu kasus aneh demi kasus aneh.\n\nKoroner wanita X si sulaman kecil\n\nSetengah bertani, setengah memecahkan kasus, gaya lambat seperti biasa.\n\nTag isi: Perjalanan waktu, cerita pertanian, ketegangan dan misteri, kehidupan sehari-hari, drama serius\n\nPerspektif Tokoh utama, interaksi Wu Wei, Liu Xiuniang, Tokoh pendukung, Dongfang Rui (Mesin Ilahi Topeng Giok) Dongfang Rui (Mesin Ilahi Topeng Giok)\n\nLainnya: Tolong Jangan Tertawa\n\nRingkasan: Semoga Anda: melihat melalui api sejelas api, dan menegakkan hukum setegas gunung.\n\nTema: Kedua tokoh utama bergandengan tangan membangun rumah indah dalam buku ini.\n\nAda bug di genre ini, tolong abaikan saja. Jawaban yang benar adalah: novel, berusia lebih dari delapan belas tahun, orisinal, yuri, peran utama, gaya antik, romansa, drama serius.", "13_b/bjU2z"], ["Rokok dan Senjata Polisi [Investigasi Kriminal]", "Rokok dan Senjata Polisi [Penyelidikan Kriminal]", "Ban Bei Jiu", 1, "141.116", "240711", 1569, 265, "· Mangsa tipe serigala dingin × umpan tipe\n\n· Sastra merah | Rival berubah menjadi kekasih | Mata-mata di dalam | IQ dan pikiran yang membingungkan | Cerita terbuka dan gelap\n\n· Kekasih yang lebih tua dengan pantang | Kecantikan ganda dan kekuatan tragis | Penebusan bersama\n\n· Panduan petir di bawah Sinopsis\n\nIkeda Yasushi, mantan kapten Divisi Investigasi Kriminal Biro Investigasi Kriminal di barat ibu kota kekaisaran, dipindahkan untuk menjabat sebagai wakil pemimpin regu tim pertama di Kota G. Kegelapan dan kejahatan, cahaya dan keadilan yang telah tertidur selama lebih dari 20 tahun di Kota G kembali bangkit.\n\nSemua orang percaya bahwa detektif muda ini, yang meraih penghargaan kelas tiga di usia 26 tahun dan tingkat deputi divisi, datang dari ibu kota ke G City hanya untuk bermalas-malasan dan menikmati sisa hidupnya, menjalani sisa hidupnya.\n\nTermasuk Zhu Yu, kapten saat ini dari Unit Investigasi Kriminal Pertama Biro Investigasi Kriminal Kota G, seorang pria yang tidak tahan dengan matanya yang penuh pasir.\n\n\"Timku, tidak ada orang tidak berguna yang diizinkan. Kalau kamu bisa, lakukan; kalau tidak, keluar. ”\n\n*\n\nSemua orang tahu mimpi buruk Zhu Yu adalah asap, malam-malam berdarah memenuhi ruang sempit itu; Yang tidak ada yang peduli adalah mimpi buruk Ikeda Yasushi sebagai senjata—peluru beralur dan pistol dengan sinyal peringatan, menjadi dosa \"pengkhianat\" yang tak bisa dihapus.\n\nPencipta mimpi buruk berasal dari orang yang sama, yang tertanam di Segitiga Emas, mengendalikan jaringan perdagangan pasar gelap global selama lebih dari 20 tahun.\n\n\"Dari muda sampai paruh baya, aku hanya pernah hampir mati sebanyak ini dua kali.\"\n\n\"Aku hampir mati dalam kematian pertamaku 20 tahun lalu, tapi kematian orang biasa itu tidak layak untuk diratapi; Dan dia yang membawa kematian kedua untukku. ”\n\n\"Dia tidak mati karena ledakan tiga tahun lalu karena seharusnya dia tidak mati,\" katanya, tapi nada suaranya jelas mengandung campuran kegembiraan dan kegembiraan yang bercampur ketakutan. \"Karena bagi seseorang sepertinya, mati adalah sesuatu yang sangat disayangkan.\" ”\n\n[Dingin di luar, panas di dalam, kapten × panas di luar, dingin di dalam, wakil kapten]\n\nAtau:\n\n[Seorang pasien PDST berat yang dipandang oleh orang luar sebagai pilar yang luar biasa, tetapi menghabiskan hidupnya untuk sembuh dari luka masa kecil× matahari kecil yang optimis, sangat cerdas dan mengalami kesulitan intelektual, terbebani oleh pikiran berat, dan lahir dengan kekurangan.]\n\n[Panduan Membaca]\n\n1. Subplot mencakup pasangan BL/romansa, tetapi plotnya sangat jarang, sangat sedikit\n\n2. Tidak ada prototipe, agak lambat untuk dipanaskan, dengan hampir tidak ada alur cerita utama di volume pertama\n\n3.1v1, kemurnian ganda, tidak ada keterikatan pihak ketiga, uke sebelumnya pernah naksir perempuan, plotnya dilebih-lebihkan dan plotnya selesai\n\n4. Pengetahuan profesional ekstrakurikuler\n\nJika saya bisa menandainya, itu akan menjadi motivasi penulis untuk menulis", "11_b/bjU0z"], ["Perjalanan kembali ke masa lalu untuk menyelidiki", "Ia melakukan perjalanan kembali ke zaman kuno untuk menyelidiki kasus-kasus", "Fang Kuai De Liu Zhi Mao", 1, "141.1.12.55", "230422", 3039, 180, "Penggemar misteri Xie Yuan tiba-tiba bertransmigrasi menjadi sebuah buku dan terikat sebagai tuan rumah Sistem Pemecahan Kasus Qingtian. Misi sistem ini adalah membantu karakter targetnya, Yan Qingchuan, memecahkan serangkaian kasus dingin, menyelesaikan sisa alur cerita sebelum kembali ke dunia nyata.\n\nXie Yu'an meletakkan tangan di pinggul dan berkata dengan percaya diri, \"Ini hanya memecahkan kasus, aku sudah familiar dengan itu.\" ”\n\nTapi sebelum dia bisa mengambil langkah besar, kenyataan memberinya pukulan tanpa ampun.\n\nSiapa targetnya, Yan Qingchuan?\n\nWakil komandan Divisi Qingtian muda, mampu, sangat tampan, tinggi, dan memiliki temperamen yang sangat baik—seorang CEO modern yang akan menjadi CEO yang benar-benar dominan.\n\nNamun, CEO yang dominan dalam buku ini bukanlah seorang yang dominan atau lembut; bahkan, dia cukup miskin.\n\nDia memancarkan aura yang mengundang orang luar untuk menjauh, seperti gunung es berjalan.\n\nSaat kita pertama kali bertemu.\n\nXie Yu meyakinkan, \"Kenapa kamu bertingkah sombong? Kenapa pura-pura?\" ”\n\nYan Qingchuan berpikir dalam hati, \"Dari mana orang bodoh ini datang?\" ”\n\nKetika mereka bertemu lagi, Xie Yu'an, untuk menyelesaikan misi, tak punya pilihan selain menangis memeluk kaki Yan Qingchuan: \"Menteri Muda, tolong terima aku masuk.\" ”\n\nResponsnya adalah lemparan tanpa ekspresi dari Lord Yan ke atas bahu.\n\nXie Yuan berteriak marah, \"Sistem, aku ingin mengubah target!\" ”\n\nSistem langsung menunjukkan pesan crash yang tidak jelas, lalu berkata: \"Baterainya terlalu lemah. Harap isi daya dengan cepat. Mode pengisian adalah untuk meningkatkan baterai saat menghubungi orang target.\" ”\n\nXie Yu'an: \"Kenapa tidak kau ganti namanya saja jadi Sistem Strategi Yan Qingchuan!\" ”\n\nSistem: \"Itu saran yang bagus. Jangan disebutkan lagi lain kali.\" ”\n\nXie Yuan: ......\n\nSejak saat itu, Xie Yuan terpaksa menempuh jalan seorang penjilat.\n\nXie Yu'an: \"Tuan Yan, biar aku isi daya. Sistem akan segera crash.\" ”\n\nYan Qingchuan mengerutkan dahi dingin dan berkata, \"Pergi sana!\" ”\n\nAtasan yang ceria, tidak konvensional, tanpa malu, X dingin, pantang abstinen, dan tsundere\n\nTag isi: Marquis Istana, Sistem, Misteri Suspense, Novel Transmigrasi\n\nKata kunci: Tokoh utama: Xie Yu'an, Yan Qingchuan ┃Tokoh pendukung: Luo Yi, Rong Shi ┃Lainnya: Kekasih muda, kekasih yang seperti musuh\n\nRingkasan: Menyelesaikan cinta dan kasus\n\nTema: Mencari cahaya dari jalan yang benar", "b/bjOxr"], ["Detektif Feng Shui", 0, "Gong Shou Jian Bei Xiao Xiong Bao", 1, "141.58", "210424", 8054, 260, "Sebagai satu-satunya pewaris dari keluarga Ling yang telah berumur delapan generasi, Ling Feng tidak tahan jika siapa pun tidak percaya pada kemampuan leluhurnya dalam feng shui dan takdir.\n\nApa? Polisi? Bahkan jika kamu meletakkan surat perintah penahanan ini di depanku dan melemparkannya ke wajahku, aku tidak akan pergi bersamamu! Bukan hanya aku tidak pergi, aku juga akan ke bawahmu malam ini untuk menghilang dan menakut-nakutkanmu!\n\nApa? Polisi yang cantik?!\n\nHmm, baunya enak.\n\nPetunjuk Penggunaan:\n\n1. Cerita ini murni fiksi; feng shui dan konten pemecahan kasus semuanya saya buat.\n\n2. Karya ini merupakan turunan dari \"The Young Lady Is Always Divorced\" dan dapat dibaca secara independen.\n\n3. Novel Selesai: \"Gadis Muda Selalu Bercerai\"\n\n4. Weibo Penulis: Harta Beruang dengan bagian atas dan bawah\n\nTag isi: Kuat dan kuat, supranatural dan supranatural, pertemuan yang menentukan\n\nKata kunci: Tokoh utama: Lingfeng, Langqing ┃ Tokoh pendukung: terlalu banyak ┃ Lainnya: feng shui, polisi, misteri\n\nRingkasan: Menyelidiki sebuah kasus dan bertemu dengan master feng shui\n\nTinjauan Singkat:\n\nSebagai satu-satunya pewaris generasi kedelapan keluarga Ling, Ling Feng sangat tidak senang dengan apa yang tidak bisa dipercaya orang dalam teknik jimatnya yang mahir. Dia membuat perjanjian dengan Dewa Kota untuk melindungi kedamaian sebidang tanah kecil itu setelah kematian ayahnya. Selamatkan jiwa pendendam, singkirkan roh jahat, dan tundukkan roh jahat. Awalnya dia berniat menjalani hidup damai dan mewariskan sihir keluarga Ling ke generasi berikutnya, tapi tiba-tiba terjebak dalam kasus misterius dan semakin dalam......\n\nCerita ini terutama didorong oleh plot, dengan setiap tautan saling terkait erat. Tokoh utama wanita terus berubah seiring berjalannya cerita. Penulis menggabungkan penalaran penuh ketegangan dengan unsur supranatural, menggunakan berbagai metode naratif untuk mengembangkan alur cerita. Di awal artikel, Anda mungkin salah paham tentang kepribadian karakter, tetapi pada akhirnya, Anda akan menemukan bahwa semua ini sudah lama diperkirakan.", "pm/h2WC"]];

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
const GS: number[] = [1, 6, 6, 0, 6, 4, 1];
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
