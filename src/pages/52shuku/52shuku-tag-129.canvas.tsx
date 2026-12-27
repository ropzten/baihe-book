import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Fanfiksi Impian Paviliun Merah";
const SUMMARY = "Rak tag Fanfiksi Impian Paviliun Merah katalog novel GL 52shuku: 13 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Fanfiksi Impian Paviliun Merah";
const SUB = "13 novel · tag Fanfiksi Impian Paviliun Merah · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Masuk ke dunia novel", "sub": "355 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Lintas dunia cepat", "sub": "273 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Bertani dan membangun hidup", "sub": "201 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Kuliner", "sub": "92 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Setia seperti anjing", "sub": "87 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Siaran langsung", "sub": "60 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Permainan tanpa batas", "sub": "55 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Dunia kerja", "sub": "51 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Intrik istana", "sub": "23 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Esports", "sub": "17 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Yuri modern · Dunia kerja", "sub": "17 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Identitas rahasia", "sub": "15 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Manis dan dimanja · Kuliner", "sub": "15 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Manis dan dimanja · Melahirkan anak", "sub": "15 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-129/", "current": true}, {"key": "t130", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Tukar jiwa", "sub": "11 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Detektif", "sub": "7 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Dunia perempuan berkuasa", "sub": "7 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Masuk ke dunia novel", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Manis dan dimanja · Lintas dunia cepat", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Bertani dan membangun hidup", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Tokoh tumbal", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Kiamat", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Kuliner", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Setia seperti anjing", "Pemalas", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Siaran langsung", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Permainan tanpa batas", "Yuri modern · Rujuk kembali", "Zombie", "Dunia kerja", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Yuri modern · Tokoh utama uke", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Guru dan murid", "Licik di balik senyum", "Yandere", "Era Republik Tiongkok", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Intrik kekuasaan", "Yuri modern · Sistem", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Intrik istana", "Metafisika", "Manis dan dimanja · CEO keluarga kaya", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Lintas anime", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Esports", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Yuri modern · Dunia kerja", "Dibenci semua orang", "Identitas rahasia", "Manis dan dimanja · Kuliner", "Manis dan dimanja · Melahirkan anak", "Kesayangan semua orang", "Fanfiksi Impian Paviliun Merah", "Sentinel dan Guide", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Tukar jiwa", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Ujian kekaisaran", "Bangsa serangga", "Detektif", "Dunia perempuan berkuasa"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["[Fanfiksi Dream of Red Mansions] Ketika gadis impian Sister Feng melakukan perjalanan melintasi waktu dan menjadi Second Sister You", "[Fanfiksi Impian Paviliun Merah] Saat Fengjie bermimpi bertransmigrasi menjadi You Erjie", "Xiao Xiao Xian", 1, "129.9", "260820", 642, 143, "(Anjing setia yang penuh gairah You Erjie × Kontrol utama yang dingin dan elegan Wang Xifeng BE - Hati-hati di BE)\n\nNamanya You Xiaojin, perempuan, dan dia suka wanita.\n\nPada usia sepuluh tahun, ia menjadi terpesona oleh Dream of the Red Chamber, dan bahkan lebih terpesona oleh Wang Xifeng dalam buku tersebut.\n\nMata segitiga phoenix, alis daun willow yang terjuntai di ujungnya.\n\nSeratus delapan hati dan mata menyatu menjadi satu, pasangan ilahi dan peri muncul di dunia fana.\n\nDia membaca novel aslinya siang dan malam, dengan putus asa membayangkan sosok dan wajah Lady Feng, membayangkan sosok itu hidup......\n\nHari itu, You Xiaojin menghabiskan tiga hari dan malam melukis lukisan halus dan teliti tentang Wang Xifeng. Sosok itu dihiasi rambut seperti awan dan wajah peri phoenix, jepit rambut emas dan jepit rambut phoenix yang bergoyang, jaket tenun kuning cerah dihiasi benang emas dan kupu-kupu yang digantung di bunga, disulam dengan indah dan menakjubkan.\n\nDia benar-benar tenggelam dalam hal itu.\n\nDetik berikutnya, sosok dalam lukisan itu tersenyum tipis, dan gelombang mengalir deras.\n\n……\n\n\"Kamu dan aku, saudari, sebaiknya hidup bersama; melayani Tuan Kedua bersama adalah jalan yang benar...... Wang Xifeng menundukkan kepala dan tampak patuh.\n\n“……”\n\nMata You Xiaojin membelalak, seolah dua hati panas dan terbakar berdetak di matanya. Dia menatap Nyonya Feng dengan intens, seperti pengembara gunung yang lapar selama tujuh hari melihat daging babi rebus yang mengilap.\n\nDia menelan ludah.\n\nBagaimana kamu bisa sampai di sini tidak penting, dan bagaimana kamu kembali tidak penting.\n\nYang penting adalah ......\n\nKamu dan aku, saudara-saudara, harus hidup dan hidup bersama!!\n\n(Artikel ini khususnya fokus pada petunjuk kedua, lanjutkan dengan hati-hati.) ）\n\nRingkasan: Di ruang bawah tanah Grand View Garden, kalahkan Wang Xifeng!\n\nTema: Tidak pernah berubah di akhir, tapi tetap menjaga integritas\n\nTag isi: Mimpi Ruang Merah, Qiang Qiang, Cinta Yang Disediakan, Mahakarya Klasik, Tragedi, BE\n\nKata kunci: Tokoh utama: You Erjie, Wang Xifeng ┃ Tokoh pendukung: ┃ Lainnya: Dream of the Red Chamber, Wang Xifeng, You Erjie, ketekunan gigih, intrik rumah tangga", "20_b/bkeHA"], ["[Red Mansion] Mesin Uap yang Merusak", "[Mimpi Kamar Merah] Mesin uap Dinasti Ming", "Xue Jing Xun Zan", 0, "12.129.92", "260618", 951, 28, "Daiyu bermigrasi ke era Chongzhen, di mana mesin uap yang mengaum dan tanah yang hancur runtuh.\n\nShi Xiangyun yang heroik dan berpikiran terbuka terbaring mabuk di bengkel yang penuh dengan cetak biru dan suku cadang.\n\nJuga dikenal sebagai:\n\n\"Chongzhen, jangan gantung diri, aku bawa mesin uap ke sini\"\n\n\"Rencana Lin Daimei untuk Reformasi Bangsa yang Jatuh\"\n\n\"Steampunk Ming\"\n\n\"Peta Uap Jinling\"\n\nKolom: Dream of the Chamber, Wuxia Fanfiction.\n\nTag isi: Mimpi Kamar Merah, Sistem, Cerita Mendebarkan, Imajinatif, Perjuangan Kekuasaan, Transmigrasi Terbuka\n\nTokoh utama, Perspektif interaktif Daiyu, Xiangyun, Tokoh pendukung, Wang Xifeng, Tanchun, Qin Keqing, Baochai\n\nRingkasan: Daiyu membangun mesin uap pada era Chongzhen\n\nTema: Kekuatan perempuan", "18_b/bkejS"], ["[Red Mansion Chai Dai] Penyembuhan Psikologis yang Tidak Biasa", "[Mimpi Ruang Merah, Chai Dai] Terapi psikologis yang tidak tepat", "Xiao Xiao Xian", 0, "58.129", "250517", 377, 83, "Pasien Xue Baochai × hipnotis Lin Daiyu\n\nInventaris modern, mungkin OOC\n\nGadis-gadis di Rongguo Mansion seperti bunga di taman, masing-masing dengan pesona sendiri, tapi mereka tidak bisa pergi sendiri; mereka hanya bisa dipetik dan dihancurkan oleh angin takdir. Dua Belas Kecantikan Jinling, Kantor Takdir Malang—apakah Cao Xueqin menyelesaikan penulisannya atau belum, kita semua mengerti bahwa bahkan Bai dan Dai terbaik pun memiliki akhir yang tragis.\n\nBayangkan mereka datang ke era modern: Baochai adalah makhluk duniawi dan berbakat, dan Daiyu memiliki kepekaan dan bakat yang luar biasa. Saat ini, mereka bukan sekadar bunga di taman; mereka mungkin tumbuh menjadi pohon tinggi yang melindungi semua orang, atau mungkin rumput liar, yang tak henti-hentinya gigih dan tangguh.\n\nKisah ini menampilkan Daiyu yang bangga dan hidup, dengan hati yang lembut dan lembut. Jika bukan di masyarakat feodal patriarkal, dia bisa saja berkembang dengan warna uniknya sendiri. Tujuan Baochai jelas dan rencananya jelas. Di bawah pengaruh bisnis keluarga modern, dia tahu bagaimana mengikuti kata hatinya sendiri.\n\nIni adalah sesi terapi psikologis untuk perempuan, di mana hipnotis Lin Daiyu membantu Baochai menemukan jati dirinya yang sebenarnya melalui sesi berulang, dan dengan kebersamaan Baochai, ia dapat menghadapi ketakutan terdalamnya.\n\nSepanjang perjalanan, Anda akan bertemu setiap gadis yang pernah berjuang di boudoir-nya, bersinar terang di era modern, semuanya bekerja keras dalam hidup dan mengalaminya.\n\nNgomong-ngomong soal plotnya.\n\nMungkin karena Xue Baochai, yang akan bertunangan, datang ke Ruang Konseling Psikologis Xiaoxiang kami dengan sikap 'coba saja' dan bertemu dengan seorang ...... Psikiater tidak konvensional Lin Daiyu.\n\nKadang berpelukan, kadang dipeluk.\n\nDan dia mengklaim bisa mendekatkan para dokter.\n\nHal ini membuat Baochai semakin bertanya-tanya apakah dia menyukai perempuan......\n\nTag isi: Mimpi Kamar Merah, Qiang Qiang, Cerita Manis, Sejarah Alternatif Modern, Novel Episodik\n\nTokoh utama: Lin Daiyu, Xue Baochai; Pendukung Tokh: Shi Xiangyun, Jia Baoyu, Miaoyu, Xue Pan; Lainnya: Double Strong, Modern\n\nRingkasan: Perjalanan Chai Dai dalam Penyembuhan Psikologis\n\nTema: Hadapilah diri batinmu, baik gelap maupun terang.", "17_b/bjZbj"], ["[Fanfiksi Red Mansion] Kode Kelangsungan Hidup Taman Grand View", "[Fanfiksi Impian Paviliun Merah] Aturan bertahan hidup di Grand View Garden", "Shi Bu Gui", 0, "69.129.83", "241209", 1120, 117, "[Artikel ini adalah Sinopsis]\n\nAturan dasar bertahan hidup untuk pemain Grand View Garden:\n\n[Aturan 1: Jangan keluar setelah jam 10 malam]\n\n[Aturan 2: Tidak boleh bersuara keras setelah pukul 6 sore]\n\n[Aturan 3: Saat keluar malam untuk buang air, bayangan di samping batu besar adalah burung pegar emas. Jangan salah sangka itu orang dewasa.]\n\n[Aturan 4: Kata-kata orang yang mengenakan gaun biru itu benar dan harus dipercaya tanpa syarat.]\n\nAturan tambahan untuk suatu instance tertentu:\n\n[Daiyu harus tidur paling lambat jam tiga]\n\n[Baochai tidak bisa berenang; apa yang kamu lihat di air jelas bukan dirinya sendiri]\n\n[Jika ada yang ingin bermain catur denganmu, tolong jangan menolak]\n\n[Jika ada yang ingin meminta bantuan menyembunyikan sesuatu, pastikan untuk menolak.]\n\nHuainan Moon: Omong kosong\n\nQin Wenchuan: Sistem rusak, hancurkan\n\nSistem:? Tidak???\n\n[Panduan Membaca]\n\n1. Kuat, baik hati, cerewet dan tak kenal ampun, lalu lakukan (Huai) x Suka bicara omong kosong dan bekerja keras tanpa mengeluh (Qin)\n\n2. Bukan literatur tradisional Dream of the Red Chamber; karakter aslinya adalah NPC dari berbagai instance, membuat omong kosong sepanjang waktu\n\n3.1v1, HE, serangan bersama, Qinhuai lock\n\nTangkapan layar Sinopsis pada 2024.06.29\n\nTag isi: Mimpi Ruang Merah, Qiang Qiang, Cinta Setia, Aliran Tak Berujung, Cerita Feel-Good, Ringan\n\nPerspektif Tokoh utama: Bulan Huainan berinteraksi: Qin Wenchuan", "09_b/bjW6g"], ["Promosi Yuanchun di Red Mansions", "Kisah Promosi Yuan Chun dalam Impian Paviliun Merah", "Fahrenheit", 0, "129", "170930", 5450, 140, "Dari kediaman pangeran hingga istana kekaisaran, dari selir hingga permaisuri janda, Yuan Chun yang terlahir kembali menapaki jalan kemajuan yang tidak biasa...... Karena tuan baru itu bukan anak kandungnya.", "15727"], ["Kisah memalukan dari Red Mansion", "Impian Paviliun Merah dengan cepat berubah menjadi cerita yang canggung", "Fahrenheit", 1, "129", "170930", 4182, 85, "Jia Wuyou, yang melakukan perjalanan melalui dunia Dream of the Red Chamber untuk menyelamatkan ibunya, menghadapi berbagai karakter, berbagai tugas, dan cheat acak.\n\nKarakter, Tokoh utama, Tokoh pendukung, hanya penonton, semuanya ada.\n\nTugas-tugasnya beragam—serius, tidak serius, dengan tingkat kesulitan yang berbeda-beda.\n\nNamun, cheat ...... Meskipun cheat-nya berkualitas tinggi, sayangnya gaya ini selalu keluar jalur...... Jika memang agak bias, selama berfungsi, itu sudah cukup.", "15726"], ["Kisah Keluarga Jia Min dan Qi di Rumah Merah", "Buku Harian Keluarga Jia Minqi dalam Mimpi Kamar Merah", "Fahrenheit", 0, "129", "170930", 4459, 83, "Terlahir kembali, Jia Min hanya berharap anak-anak ada di sekitar lututnya dan kesehatan seluruh keluarga.\n\nAyahnya, Jia Daishan, yang juga telah dikenal di dunia bawah, berkata, \"Jika kamu ingin keluarga dan teman harmonis dalam hidup ini, kamu harus terlebih dahulu memenuhi kebahagiaan orang lain.\"\n\nDengan demikian, Jia Min menempuh jalan kebaikan.\n\nTentu saja, dia hanya membantu mereka yang layak dibantu; sedangkan bagi mereka yang berniat berbahaya, dia harus membiarkan mereka bertahan sendiri.", "15725"], ["Rumah Merah: Melalui Hutan", "Paviliun Merah menembus lautan hutan", "Fahrenheit", 0, "129", "170930", 7392, 127, "Dia mabuk di jamuan perayaan dan terbangun mendapati dirinya berubah menjadi Lin Meimei...... Ayahnya, Daiyu, sudah dibawa untuk tinggal di kediaman Rong.\n\nLin Hai, yang hampir kehabisan napas dalam waktu yang dibutuhkan untuk membakar dupa, menetapkan tiga tujuan untuk dirinya sendiri setelah menerima kenyataan dan memahami situasi:\n\nPertama, mengobati penyakit.\n\nKedua, untuk mengembalikan putrinya.\n\nKetiga, ganti kaisar.\n\nArtikel ini juga dikenal sebagai \"Spesialis Infertilitas Mana yang Qiáng?\" \"Dan 'Lord Lin dari Guanyin yang Memberi Anak.'\"\n\nPemeran utama pria menjanjikan secara seksual, terutama dalam garis karier, dengan garis emosional sebagai pelengkap, 1 lawan satu, akhir yang bahagia.\n\nCatatan khusus: PS: Nama belakang ayah Lin Meemei adalah Lin, nama depan Hai, nama kehormatan Ruhai, seperti yang terlihat di Bab 2 Dream of the Red Chamber.\n\nPPS: Cerita ini menampilkan Baoyu dan Daiyu sebagai pasangan, dengan Baoyu menikah ke dalam keluarga.\n\nPenulisnya sangat fanatik penamaan, termasuk nama dan judul sastra, dan tingkat Sinopsis-nya sudah lama berada di antara lulus dan gagal.\n\nOleh karena itu, judul ini tidak pernah mencari daya tarik estetika (karena tidak kasar), melainkan kesederhanaan dan kekasaran, sehingga mudah dipahami sekilas.\n\nTag isi: Mimpi Kamar Merah - Bepergian melintasi waktu dan ruang\n\nKata kunci: Tokoh utama: Lin Hai ┃ Tokoh pendukung: Terlalu panjang untuk ditulis ┃ Lainnya: Dream of the Red Chamber Medali Perak Ulasan Editor:\n\nSetelah pingsan dalam keadaan mabuk di jamuan perayaan, Lin Hai terbangun dan menjadi ayah dari Lin Daimei, yang memiliki nama yang sama. Lin Hai mewarisi ingatan pemilik asli dan sedikit rasa polos, tetapi juga memiliki kode curang luar biasa: memperpanjang hidupnya sendiri dengan meminta orang lain \"menggendong bayi.\" Untuk memenuhi keinginan pemilik asli dan mewujudkan ambisinya, lajang sebelum perjalanan waktu dan ayah tunggal setelah perjalanan waktu memutuskan untuk pergi ke utara mencari putrinya, mencari promosi, dan berusaha bertahan lama, tidak pernah mengulangi kehidupan tragis pemilik dan putri aslinya. Artikel ini juga dikenal sebagai \"Spesialis Infertilitas Mana yang Qiáng?\" \"Dan 'Lord Lin dari Guanyin yang Memberi Anak.'\" Cerita mengalir lancar, bahasanya cerdas, plotnya padat, dan penuh keseruan.", "15724"], ["Menjelajahi Musim Semi di Rumah Merah dan Menikah Jauh", "Eksplorasi Musim Semi Kamar Merah Menikah dengan Jauh", "Chu Qiu", 0, "41.129", "170902", 5608, 68, "Berfantasi tentang hidup setelah menikah jauh hanyalah fantasi......\n\nTag isi: Mimpi Kamar Merah, novel pertanian, melakukan perjalanan melintasi waktu dan ruang", "14658"], ["Istri Keluarga Lin di Rumah Merah", "Menantu perempuan keluarga Lin dalam Mimpi Kamar Merah", "Chu Qiu", 0, "129", "170902", 5524, 117, "Dia bertransmigrasi menjadi Shi Xiangyun, hanya untuk menemukan bahwa dunia Dream of the Red Mansion telah berubah total.\n\nJia Min, Daiyu, dan Lin Xinghe, keluarga Lin, semuanya masuk ke rumah Jia...... Jia Zhu sebenarnya masih hidup......\n\nXiangyun tidak akan menikah dengan Wei Ruolan, melainkan Lin Xinghe. Jika dia ingin menjadi saudara ipar Daiyu, dunia seperti apa itu?\n\nCatatan khusus: Artikel ini sangat imajiner......\n\nPS: Karya ini dianggap sebagai fanfiction dari delapan puluh bab pertama Dream of the Red Chamber, tidak terkait dengan kelanjutan empat puluh bab oleh Gao E. Misalnya, rencana pertukaran Wang Xifeng dan dukungan mendadak Nenek Jia untuk pernikahan emas dan giok sama sekali tidak ada hubungannya dengan cerita ini.\n\nTag isi: Mimpi Kamar Merah, Novel Pertanian Perjalanan Waktu\n\nUlasan Editor:\n\nBerpindah ke Shi Xiangyun, dia mengalami kehidupan yatim piatu yang tunduk. Bibi yang keras dan pengasuh yang kasar mengganggu saraf tokoh utama wanita. Untungnya, dia bisa berlindung di keluarga Jia dan mengobrol dengan \"sahabatnya\" Baoyu untuk mengisi waktu. Tapi situasi seperti apa ini? Jia Min dan Jia Zhu sebenarnya masih hidup? Keluarga Lin memiliki seorang putra yang lahir dari selir yang juga sangat sukses? Nenek Jia mengatur agar dia menikah dengan keluarga Lin? Daiyu sudah jadi bibi kecilnya?! Apakah ini benar-benar Dream of the Red Chamber karya Cao Xueqin? Apakah ini versi bajakan?! Artikel dibuka dengan membalikkan beberapa latar novel asli, memberikan nuansa yang menyegarkan. Penulisan penulis sangat baik, dengan penggambaran karakter yang teliti. Karakter Xin Xiangyun tetap ceria dan hidup, dan pemeran utama pria asli Lin Xinghe sangat menarik perhatian. Ketika Xiangyun menjadi menantu keluarga Lin, bisakah ia menyelesaikan urusan rumah tangga yang sulit bagi pejabat jujur, mengelola hubungan antara ibu mertua dan kakak ipar, serta meraih kebahagiaannya sendiri?", "14653"], ["Bunga-bunga di Rumah Merah melayang dengan sendirinya dan air mengalir dengan sendirinya", "Bunga-bunga Paviliun Merah mengapung dan gugur, dan air mengalir sendiri", "Xu Xu Tu Zhi", 0, "129.54", "170811", 6991, 88, "Fiksi penggemar Dream of Red Mansions karya Xu Xu Tuzhi, tetapi alur cerita pada dasarnya tidak melibatkan Brother Bao, Sister Bao, Sister Lin.", "13189"], ["Air jernih dan batu giok Red Mansion", "Air jernih Paviliun Merah berkilau seperti giok", "Wan Yi", 0, "129.54", "170721", 3399, 167, "[Sinopsis]\n\nSatu peta mengungkapkan ambisi; membagi dunia menjadi tiga—siapa yang akan keluar sebagai pemenang?\n\nMengapa nenek yang penuh kasih perlahan menghilang? Bagaimana kehangatan kekasihnya bisa hilang di dalam wajan?\n\nKerabat darah tidak mampu menahan skema otoritas yang kuat; perlindungan awal telah memudar.\n\nTapi mengapa mata itu masih muncul dalam mimpi? Hati yang tenang gelisah,\n\nNamun itu tetap terngiang di hatinya untuk waktu yang lama, tidak pernah terjadi? Dia pikir mereka akan menjadi orang asing sejak saat itu, tapi tak terduga, mereka bertemu lagi......\n\nLiku-liku, kebenaran dan kebohongan, nasib air dan giok ditakdirkan oleh surga......\n\nDaiyu cerdas dan baik hati, dengan kecantikan yang tiada tara. Plot yang mengejutkan membuatnya tidak bisa menikmati kehidupan tanpa beban di kamar tidurnya. Menghadapi krisis nasional dan perselisihan keluarga, tanggung jawab seperti apa yang dimiliki seorang wanita lemah?\n\nShui Rong, pangeran misterius, tidak mendapat jawaban. Sebagai putra sulung keluarga kerajaan, tanggung jawab berat membebani pundaknya. Dia bertemu Daiyu secara kebetulan dan jatuh ke tengah-tengah itu.\n\nMo Liyang, dengan temperamen buruk dan gadis muda yang bangga, memiliki beberapa gagasan maju. Dia adalah teman masa kecil kaisar tetapi tidak bisa meyakinkan dirinya untuk menerima peraturan leluhur Tiga Istana dan Enam Pengadilan, dan akhirnya memilih untuk pergi.\n\nShui Qingchuan, seorang kaisar, sangat mencintai Liyang, namun tidak melihat perlunya tiga istana dan enam istana. Menghadapi kepergian kekasihnya, apa yang harus dia lakukan?\n\n001 Permusuhan\n\nIbu kota ini berbeda dari pesona Suzhou.\n\nBahkan di sepanjang kanal di ibu kota, jejak ukiran manusia menumpuk tinggi, terutama hanya sehari atau dua sebelum tiba di ibu kota. Saat senja, kamu tidak bisa melihat asap memasak yang melengkung, dan di siang hari, kamu tidak bisa melihat para wanita mencuci pakaian di tepi sungai. Pagar tinggi memisahkan sungai dari tepi sungai, menciptakan dunia keajaiban. Pagar pagar diukir dan dilapisi emas, berbentuk indah. Ini pasti jalur yang diambil kaisar saat bepergian, dan dia telah menempuh dengan sangat detail untuk mendekorasi dan mendekorasi.\n\nNamun, keindahan Suzhou bukanlah sesuatu yang berani dan rumit; lebih mirip lukisan lanskap yang elegan, kadang-kadang menampilkan pemandangan alam yang dibuat dengan keahlian ilahi sehingga membuat orang enggan menambahkan detail yang tidak perlu. Para cendekiawan dan penyair paling menyukai Jiangnan; tanpa kepekaan dan penindasan dari pusat politik, bakat puisi dapat berkembang. Di era yang makmur, mahakarya tidak perlu memuji raja atau memikirkan negara dan rakyatnya; mereka hanya mengikuti alur, merenungkan kehidupan dan mengomentari masa lalu dan masa kini.\n\nMeski dulu ia berada di tengah-tengahnya tanpa merasa berharga, kini sebuah perahu sendiri melayang semakin jauh, dan dengan rasa sakit kehilangan ibu dan ayahnya, Daiyu menyandarkan dagunya di tangan dan menatap jauh melalui tirai, tiba-tiba berharap jalur air ini tak pernah berakhir......\n\nJia Min jatuh sakit parah. Meskipun suaminya tanpa lelah merawatnya, dan putri tercintanya menyajikan teh dan obat sebagai tanda bakti kepada orang tua, nasibnya pada akhirnya tidak bertahan lama. Dia tidak tahan takdir, akhirnya meninggalkan semua cinta dan kebencian, dan kesedihannya pun memudar. Setelah mendengar kabar kematian itu, Nyonya Jia dari Rongguo Mansion di ibu kota berulang kali menulis surat memohon kepada Lin Ruhai, memohon agar ia memohon atas rasa sakit dan kerinduannya pada putrinya, serta mengizinkan cucunya Daiyu datang ke ibu kota untuk menemaninya sebentar demi menenangkan hati ibunya. Daiyu, yang khawatir tentang kesehatan Ruhai, awalnya tidak ingin pergi. Saat Jia Min masih hidup, dia hanya sesekali berkorespondensi dengan Nenek Jia dan tidak pernah memiliki kerabat dekat. Untuk memenuhi kewajiban anak kepada ibunya, Fang setuju dan mengambil cuti Lin Rupai untuk tinggal sebentar di ibu kota. Rute air itu panjang, dan dikhawatirkan pemisahan akan cukup lama. Meskipun disebut short stay, sebenarnya sangat melelahkan.\n\nTiba-tiba, suara lembut memanggil, \"Nona, nakhoda mengirim kabar bahwa waktunya hampir tiba. Tolong minta seseorang menyiapkan semuanya sebelum Anda bisa turun dengan tenang.\" Xueyan memegang jubah Daiyu dan berkata pelan, \"Tuan, jika Anda punya instruksi lain, silakan turun ke darat. Setelah kita mendarat, tidak pantas untuk berbalik.\" ”\n\nSetelah beberapa saat, Daiyu akhirnya pulih dari kesedihannya. Setelah beberapa saat, dia dengan lembut menghapus air matanya dengan sapu tangan dan berkata pelan, \"Bukankah kamu dan pengasuh itu sama-sama lalai kemarin...... Tidak perlu khawatir lagi. Aku hanya sendirian, jadi apa lagi yang bisa aku pegang...... Dia sensitif dan penuh perhatian, dan belum sepenuhnya pulih dari kesedihan ibunya. Dia memulai perjalanan ke ibu kota untuk menemui keluarga kakek dari pihak ibu, yang belum pernah dia lihat sebelumnya, merasa agak asing dan sulit dipahami.\n\nXueyan tahu pasti dia merindukan ayah dan ibunya yang sudah meninggal lagi, jadi dia menjadi acuh tak acuh dan tidak berkata apa-apa lagi. Dia hanya mengikat jubah untuk Daiyu, lalu berlutut untuk merapikan roknya. Setelah Daiyu sedikit tenang, dia berdiri menawarkan teh, berkata, \"Nona, Anda terlalu banyak berpikir. Guru berterima kasih atas titah Jia Tua dan merindukan putri serta cucunya. Karena keluarga Lin pada akhirnya terlalu sedikit, dan tuan sibuk dengan tugas resmi dan mungkin tidak bisa menemanimu, dia hanya mengirimnya ke sini untuk tinggal sebentar. Segera, dia akan dibawa kembali. Mendengar ini, ......\" Xueyan berhenti sejenak dan tersenyum:\" Aku dengar keluarga Jia punya banyak saudara perempuan dan laki-laki, dan gadis muda itu punya teman bermain. Oh, dan ada juga sepupu yang lahir dengan giok di mulutnya. ”\n\n\"Kamu tidak banyak membaca, tapi cukup fasih......\" Meski Daiyu sejenak meredakan kerutan di dahinya, ada sedikit kesedihan yang menyelimuti dirinya. Dia merapikan jepit rambut mutiara perak-putih di samping sanggulnya, menghela napas, dan berkata, \"Kalau bukan karena kerinduan Nenek, aku tidak akan ingin datang ke ibu kota. Siapa peduli dengan saudara laki-laki? Aku memang tidak suka. Lebih baik tetap di sisi Ayah.\" Ibu baru saja meninggal tidak lama yang lalu, dan aku meninggalkan rumah lagi...... \"Memikirkan Lin Ruhai, Daiyu akhirnya tak bisa menahan diri. Air mata mengalir di pipinya seperti mutiara yang pecah, diusap berulang kali, namun tetap mengalir.\n\n\"Sekarang kita sudah tiba di ibu kota, Nona, lebih baik kita tinggalkan dulu dulu. Setelah kamu menenangkan perintah Old Jia, barulah kita bisa membuat rencana. Saat waktunya tiba, sang tuan pasti akan mengirim seseorang untuk menjemputnya...... \"Begitu Xueyan selesai bicara, dia tiba-tiba merasakan perahu berhenti dan dengan cepat menstabilkan Daiyu. Ternyata, tanpa sadar, di tengah percakapan mereka, kapal sudah berlabuh.\n\nSuara rendah terdengar dari luar, seolah pengasuh sedang memberi perintah. Lalu, langkahnya menginjak papan perahu, dan perahu bergoyang sedikit.\n\nSiapa pendatang baru? Jia Lian yang datang menjemputnya, ditemani oleh tiga pelayan dan pelayan tingkat ketiga. Kuda, kereta, dan kursi sedan semuanya sudah siap, dan mereka sudah menunggu cukup lama.\n\nJia Lian mendekat dan bertukar sapaan dengan Jia Yucun di perahu kecil itu. Pelayan utama memimpin rombongan ke kapal besar keluarga Lin. Karpet merah terbentang hingga pintu kabin, dua baris berdiri berurutan, lalu membungkuk dan menyapa masuk, tersenyum lebar: \"Dengan hormat menyambut Nona Lin.\" ”\n\nPengasuh keluarga Lin yang menjaga di luar dengan cepat membuka pintu kabin. Xueyan membantu Daiyu berjalan keluar perlahan, diikuti oleh Nanny Wang, membawa barang-barang seperti jepit rambut Daiyu, cincin, kotak perhiasan, dan barang-barang lainnya.\n\nLangkahnya ringan dan anggun, tubuhnya yang halus bergoyang. Tanpa disengaja, jari-jarinya yang halus seperti giok terangkat ringan. Wanita tua itu dengan cepat meraih untuk menyentuhnya, terkagum-kagum pada tangan Daiyu yang seperti gading. Dia lalu menatap sedikit untuk memeriksa wajahnya—benar-benar luar biasa! Meski ia mengenakan aksesori polos untuk menjalankan tugas kebaktiannya, bahkan tanpa riasan, semua gadis muda dan pelayan di rumah itu tetap kalah menonjol. Bukan hanya temperamen gadis muda itu kemungkinan diwariskan, tapi dia juga tiba-tiba mengenang semangat anggun dan bangga Master Lin di masa mudanya. Ia menghela napas dalam hati, untuk orang seperti itu, bagaimana mungkin seorang orang tua sanggup mengirimnya ke alam ini!\n\n\"Nona Lin, tolong bantu saya dengan baik!\" Wanita tua itu teringat nasihat Zhou Rui dan tak bisa menahan diri untuk menimbangnya saat berjalan, tersenyum sopan, \"Nona, perjalanan Anda melelahkan. Nyonya Kedua kami sangat menyayangi Anda. Tolong atur agar Anda bisa beristirahat di Biara Jingxin yang dekat sebelum berangkat.\" ”\n\n\"Ini...... Tapi apa artinya? Daiyu terdiam, bingung—bagaimana bisa dia begitu ramah? Xueyan buru-buru bertanya, \"Apakah masih ada jarak tersisa?\" ”\n\n\"Tidak, tidak jauh.\" Pelayan itu cepat-cepat menggelengkan kepala, menatap Jia Lian yang sibuk bertukar basa-basi dengan Jia Yucun, tapi tidak mendapat jawaban. Dia ragu dan berkata, \"Nyonya khawatir tentang kesehatan gadis muda itu, jadi dia tidak perlu terburu-buru. Cukup katakan padanya untuk istirahat dengan baik sebelum berangkat.\" ”\n\n\"Logika macam apa itu!\" Xueyan tak bisa menahan rasa marah dan hendak mengatakan sesuatu, ketika tiba-tiba Daiyu mencubit lengannya dengan lembut.\n\n\"Tolong tunjukkan jalan.\" Mata Daiyu meredup, tapi ekspresinya tetap tenang dan sopan.\n\n\"Aku tidak berani!\" Aku tidak berani menerimanya! Nenek tua itu cemas dan cepat-cepat menyuruh pembantu mengangkat tirai sedan, membantu Daiyu duduk dengan benar, lalu berbalik mengundang Xueyan dan Nanny Wang untuk menggendong anak kedua ke yang lebih kecil. Dia tak bisa menahan diri untuk bertanya-tanya: jelas Nyonya yang memerintahkan Master Kedua Lian untuk mengaturnya, jadi bagaimana mungkin dia bisa dijadikan pion? Untungnya, Nona Lin tidak keras kepala memberontak. Meskipun tidak senang, dia tidak langsung kehilangan muka dan hanya membakar dupa.\n\nJia Lian saling bertukar sapaan sambil mengamati wanita tua itu dan yang lain serta mendengarkan. Melihat semuanya aman, dia tiba-tiba berbalik dan pergi ke kursi sedan untuk menyapa sepupunya, sementara Daiyu membalas salam di balik tirai.\n\nTak lama kemudian, kereta tiba di Biara Jingxin. Kuil itu kecil, dengan tiga halaman berurutan. Lian Er dan para pelayan menunggu di halaman luar untuk minum teh, sementara para pelayan lain menunggu di halaman kedua. Pelayan itu mengantar Daiyu masuk dan menempatkannya sebelum berjalan pelan ke halaman luar.\n\n\"Master Lian Kedua, lihat ...... ini\" — penuh keluhan dan ketakutan.\n\n\"Apa yang perlu ditakuti? Kalau langit jatuh, Nyonya akan mengangkatnya. Bukankah kau bilang apa-apa lagi? Sepupu Lin memang peka, jadi kenapa dia harus peduli juga!\" Jia Lian meludahkan batang teh yang dia ludahi dengan jijik, mengangkat jubahnya, menyilangkan kaki, dan meletakkan cangkir teh ke samping.\n\n\"Ya, ya!\" Master Kedua masuk akal, jadi Nona Lin baik-baik saja, tapi nenek tua itu ...... nenek itu berkata, malu-malu seolah tidak mau, sambil menggumamkan kepala. Nyonya Kedua mengatakan saat itu bahwa Nona Lin berbakti, dan keluarga Jia adalah keluarga terkemuka, jadi mereka tidak boleh membiarkan kesetiaan dan bakti orang luar bertentangan dengannya. Dia bersikeras pergi ke biara untuk memberi penghormatan atas penjelasan itu. Orang yang bermata jernih ini tidak menyukainya dan membuat masalah tanpa alasan, tapi Master Kedua Lian licik dan menghindari menyinggung orang lain.\n\n\"Kalian orang tua bodoh benar-benar tidak punya pengalaman!\" Jia Lian mendengus, \"Nyonya akan mengurus semuanya sendiri, kamu tidak perlu khawatir!\" Dengan tidak sabar, dia bangkit, mengibaskan lengan bajunya, dan pergi, sehingga wanita tua itu tidak punya pilihan selain membuatnya kesal.\n\nBerbicara tentang Daiyu, melihat patung Guanyin yang bermartabat dan baik hati yang tersimpan di ruang dalam biara, dia tak bisa tidak memikirkan Jia Min. Dia berlutut di bantal meditasi, hormat membungkuk tiga kali, dan diam-diam berdoa untuk orang tuanya.\n\nNanny Wang mengerutkan dahi dan tidak berkata apa-apa. Xueyan, bagaimanapun, masih muda dan cukup impulsif. Melihat Daiyu tetap diam, dia tak bisa menahan rasa kesal dan melangkah maju, berkata, \"Nona, tidak ada yang namanya ini di dunia ini. Setelah banyak permintaan, Anda datang ke ibu kota, dan sekarang Anda tiba di rumah kerabat, membuat masalah tanpa alasan.\" Bagaimanapun, gadis muda itu ......\"\n\n\"Xueyan!\" Daiyu berkata pelan, \"Aku tamu di ibu kota, hanya untuk nenek tua itu. Soal bagaimana orang lain melihatku, itu benar-benar tidak ada gunanya.\" Hari ini, upacara penyambutan kapal dilaksanakan dengan cermat, dan kereta, kuda, serta kursi sedan berkualitas tinggi, namun diam-diam, mereka jelas membedakan diri dari keluarga Lin. Meski terdengar menyenangkan, aku sangat mengerti: mulai hari ini, Xueyan tidak boleh seceroboh di rumah. Dia harus berhati-hati di setiap langkah, setidaknya setengah tahun, tidak lebih dari setahun...... sampai ke selatan Sungai Huai. ”", "11802"], ["Pulau Bunga Persik dan Rumah Merah", "Pulau Bunga Persik dan Kamar Merah", "Feng Yu Liu Li", 0, "2.129", "170720", 6459, 84, "Pulau Bunga Persik, tempat Sang Guru Obat menetap, adalah tempat misterius dengan sistem pembelajaran yang luas. Lin Lang, murid sampingan keluarga Lin yang lahir di pulau itu, belajar banyak hal dan berharap menjadi generasi baru Ahli Sesat Timur. Tak terduga, ia mendapati dirinya di Red Mansion bersama tetua klan bernama Lin Hai. Bisakah kamu bayangkan seperti apa Lin Daiyu yang cerewet dan lembut? Saya menantikannya! Kaisar Wu dari Han juga memiliki hidung berair, dan Kaisar Taizong dari Tang mengenakan celana terbuka di selangkangan. Haruskah kita membiarkan wanita kadang-kadang tidak anggun seperti itu?\n\nTag isi: Empat Novel Klasik Besar, Keluarga Aristokrat, Kelahiran Kembali, Ruang Portabel\n\nKata kunci: Tokoh utama: Lin Lang ┃ Tokoh pendukung: Lin Hai, Jia Min, Lin Daiyu, dan karakter lain dalam Dream of the Red Chamber ┃ Lainnya: Rebirth, Dream of the Red Chamber, Peach Blossom Island, Learning Department", "11721"]];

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
const GS: number[] = [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3];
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
