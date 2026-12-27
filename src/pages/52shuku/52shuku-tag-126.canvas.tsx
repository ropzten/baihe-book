import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Manis dan dimanja · Kuliner";
const SUMMARY = "Rak tag Manis dan dimanja · Kuliner katalog novel GL 52shuku: 15 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Manis dan dimanja · Kuliner";
const SUB = "15 novel · tag Manis dan dimanja · Kuliner · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Masuk ke dunia novel", "sub": "355 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Lintas dunia cepat", "sub": "273 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Bertani dan membangun hidup", "sub": "201 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Kuliner", "sub": "92 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Setia seperti anjing", "sub": "87 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Siaran langsung", "sub": "60 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Permainan tanpa batas", "sub": "55 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Dunia kerja", "sub": "51 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Intrik istana", "sub": "23 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Esports", "sub": "17 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-121/", "current": false}, {"key": "t122", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Yuri modern · Dunia kerja", "sub": "17 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Identitas rahasia", "sub": "15 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Manis dan dimanja · Kuliner", "sub": "15 novel", "url": "/52shuku/52shuku-tag-126/", "current": true}, {"key": "t127", "title": "Manis dan dimanja · Melahirkan anak", "sub": "15 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Tukar jiwa", "sub": "11 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Detektif", "sub": "7 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Dunia perempuan berkuasa", "sub": "7 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Masuk ke dunia novel", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Manis dan dimanja · Lintas dunia cepat", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Bertani dan membangun hidup", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Tokoh tumbal", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Kiamat", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Kuliner", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Setia seperti anjing", "Pemalas", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Siaran langsung", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Permainan tanpa batas", "Yuri modern · Rujuk kembali", "Zombie", "Dunia kerja", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Yuri modern · Tokoh utama uke", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Guru dan murid", "Licik di balik senyum", "Yandere", "Era Republik Tiongkok", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Intrik kekuasaan", "Yuri modern · Sistem", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Intrik istana", "Metafisika", "Manis dan dimanja · CEO keluarga kaya", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Lintas anime", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Esports", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Yuri modern · Dunia kerja", "Dibenci semua orang", "Identitas rahasia", "Manis dan dimanja · Kuliner", "Manis dan dimanja · Melahirkan anak", "Kesayangan semua orang", "Fanfiksi Impian Paviliun Merah", "Sentinel dan Guide", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Tukar jiwa", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Ujian kekaisaran", "Bangsa serangga", "Detektif", "Dunia perempuan berkuasa"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Saat koki bertemu dengan ratu film: 100% hewan peliharaan yang manis", "Saat Koki Bertemu Aktris Terbaik: 100% Romansa Manis", "Dong Tian Chi Yang Rou", 0, "126.64", "251021", 2802, 111, "", "21_b/bkbuu"], ["Rasa cinta dimulai di dapur", "Rasa cinta dimulai dari dapur", "Bing Mao Lian", 1, "126.64", "250502", 949, 132, "Di dunia makanan, kasih sayang dan cinta keluarga saling terkait, dan setiap hidangan adalah kisah tentang emosi.\n\nPasangan [A Foodie X Beautiful Chef]\n\n---\n\nMakanan membentuk ikatan magis! Satu kali makan bisa mengubah nasibmu!\n\nMengisi perutmu? Salah! Mengisi hati!\n\nSiapa sangka pertemuan dua wajah seperti itu akan membuatnya mengenang bertahun-tahun!\n\nTakdir memainkan trik—makanan lezat ternyata menjadi rahasia mereka untuk pertemuan berikutnya!\n\nSebenarnya ada aksi seperti itu! Makanan benar-benar bisa mengubah hidup!\n\nTiga tahun lalu, setelah melewati Song Baihe, Qian Qian menolak menyerah dan perlahan-lahan menjadi pecinta kuliner di toko itu.\n\nRestoran memberikan pemberitahuan \"selamat tinggal\".\n\nDia pikir takdir hanya lelucon, tapi saat harapan memudar, takdir menyalakan kembali benang yang kusut di antara mereka.", "02_b/bjYNh"], ["Gambarlah istriku dengan tanganku", "Aku menggambar istriku dengan tanganku sendiri", "Yang Chen Wei", 1, "13.126.64", "230629", 1806, 238, "Gu Liangchen baru-baru ini mendapatkan tetangga baru.\n\nPada hari tetangga pindah, dia membawa tiga kucing, dua anjing, dan sebuah sugar glider. Barang-barang yang berkaitan dengan hewan peliharaan dipindahkan dalam satu pagi penuh, masih belum selesai, benar-benar sebuah \"rumah kaya.\"\n\nGu Liangchen, yang menjalani kehidupan di dunia bawah, terpaksa bangun dan melukis dengan dua lingkaran hitam besar di bawah matanya.\n\nHari-hari bising ini berlangsung lama—\n\nDia hampir tidur ketika tetangga mulai menggoda kucing itu; Dia bersiap melukis, memberi makan hewan peliharaan di sebelah; Dia ingin keluar malam, dan tetangga akan keluar dan mengajak anjing jalan......\n\nAkhirnya, suatu hari, Gu Liangchen yang cemas sosial mencari alasan dan mengetuk pintu tetangga seperti membakar perahunya.\n\nPintu terbuka, tapi Gu Liangchen tidak melihat satu pun orang.\n\nMelihat ke bawah, dia melihat seekor husky duduk tegak di tanah. Di sebelah husky itu duduk seekor kucing ragdoll.\n\nHusky: Guk!\n\nRagdoll: Meow~\n\nGu Liangchen: ......\n\nSetelah beberapa saat, Yu Wenqin keluar dari pintu masuk dengan rambutnya yang sedang mengeringkan dan mengering.\n\n\"Direktur, apakah Anda membuka pintu dengan santai lagi?\"\n\nHusky itu mengeluarkan lolongan, mata birunya tertuju pada Gu Liangchen.\n\n\"Liangchen?\"\n\nHanduk di tangan Yu Wenqin jatuh, dan matanya tiba-tiba memerah.\n\nMelihat siapa yang datang, Gu Liangchen membanting pintu dan lari panik.\n\nDia tidak pernah membayangkan bahwa tetangga sebelah adalah mantan pacarnya, yang sudah bertahun-tahun tidak dia hubungi.\n\n[Ilustrator bos besar yang cemas secara sosial & blogger hewan peliharaan yang keren secara sosial / Cerita manis! 】\n\nTag isi: Rekonsiliasi, Makanan, Cerita Manis, Selebriti Internet\n\nKata kunci: Tokoh utama: Gu Liangchen, Yu Wenqin ┃ Tokoh pendukung: A, B, C, D ┃ Lainnya:\n\nRingkasan: Blogger hewan peliharaan imut & ilustrator yang cemas secara sosial\n\nTema: Biasa tapi tidak biasa-biasa saja, selalu bahagia dan puas, berusahalah menjalani hidup dengan baik~", "b/bjPyW"], ["Kakak ini adalah pacarku", "Saudari ini pacarku", "CtrlZ", 1, "126.64", "220320", 1104, 158, "Liu Honghui dan pasangannya yang menikah lagi meninggal dalam kecelakaan mobil, meninggalkan Liu Shen dengan saudara tiri. Liu Shen sendiri bahkan belum tahu cara hidup saat menjadi wali Changxi.\n\nSetelah itu, Liu Shen masih takjub betapa cepatnya waktu berlalu, dan Chang Xi sudah memikirkan bagaimana menjadikan Liu Shen wali pertamanya lalu pacarnya.\n\nChang Xi dulu mengira Liu Shen membencinya.\n\nLiu Shen: \"Jangan terlalu dipikirkan.\" ”\n\nLiu Shen: \"Apakah kamu akan tinggal di bawah atap yang sama dengan seseorang yang tidak kamu sukai?\" ”\n\nLiu Shen: \"Apakah kamu akan memasak untuk seseorang yang tidak kamu sukai?\" ”\n\nLiu Shen: \"Apakah kamu menjemput dan mengantar orang yang tidak kamu sukai ke dan dari sekolah?\" ”\n\nLiu Shen: \"Apakah kamu selalu khawatir apakah orang yang tidak kamu sukai itu bahagia? Apakah itu sedih?\" ”\n\nChang Xi: \"Kalau begitu kamu suka aku?\" ”\n\nLiu Shen: \"Aku tidak melakukannya.\" ”\n\nChang Xi: \"Kalau begitu aku suka kamu.\" ”\n\nLiu Shen: \"Aku akan tanya Pengacara Wang. Kalau aku terpengaruh oleh wali dan tetap jatuh cinta padanya, haruskah aku bertanggung jawab?\" ”\n\nChang Xi: \"Tentu saja aku harus bertanggung jawab, tapi ini hanya sebagai pacarku.\" ”\n\nPerlambat hingga hangat dan diangkat setiap hari\n\nTag isi: Dekat dengan Air, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Liu Shen, Chang Xi ┃ Tokoh pendukung: Yin Yue, Chi Keyi, Xie Nian, Chang Qi, Yao Xiaoyu ┃ Lainnya:\n\nRingkasan: Tentang tugas wali\n\nTema: Hanya ada satu bulan di Bumi, dan aku akan tinggal bersamamu.", "b/h7UC"], ["Saya membuka restoran di daratan Cina", "Saya menjalankan restoran di daratan Tiongkok", "Bi Shui", 0, "126.64", "210913", 2029, 111, "[Ding! Kepada manajer toko, Anda telah menyelesaikan tugas dasar pertama. Silakan pilih karyawan pertama Anda! 】\n\n[A. Utusan Ilahi Bewhite B. Elf Kanassi c. Kurcaci Liminaina D. Sihir Manusia]\n\nYe Jianxiang mengetuk model elf itu dengan jari ringan, menatap rambut keriting panjang keemasan itu, cahaya hijau samar dari mata setengah tertutup, kulitnya yang sangat cerah, dan bibir merah basah yang sedikit mengerucut—itu dia!\n\n—Elf Kanashi!\n\n— Karya baru yang akan datang: \"Naga Iblis dan Putri Berakhir Bersama\"\n\nSebagai naga unik, Hagen Lace tak pernah berani memikirkan untuk mencuri sang putri; dia hanya ingin bertani dengan tenang, tapi tak terduga, selalu ada orang yang sembrono mengaku sebagai pahlawan yang datang mengganggunya.\n\nDia berulang kali mengalahkan para pahlawan dan memaksa mereka bertani untuknya.\n\nSampai dia mengalahkan pahlawan ke-108 dan menjadikannya pelayan, membiarkan dia bertani untuknya.\n\nDia marah, dia tidak puas.\n\nMengapa orang-orang ini selalu memikirkan cakar hitam legamnya yang berkilau yang bisa membelah gunung dan batu dengan satu cakar, sayap yang menutupi langit dan matahari, serta kepala naga kesayangannya?\n\nSebagai naga, apakah dia peduli dengan kebanggaannya?\n\nDia bertekad melihat betapa cantiknya putri itu, layak bagi begitu banyak orang yang mengejarnya hanya untuk menikahinya!\n\nKemudian di perjalanan, dia bertemu dengan seorang pahlawan unik. Dia berkulit cerah dan cantik, dengan kepribadian yang lembut dan perhatian. Dia mahir memasak dan berbicara dengan suara yang ramah.\n\nHagen Lace benar-benar mabuk. Ah, pahlawan ini sangat hebat, aku benar-benar ingin membawanya kembali ke sarangnya dan menyembunyikannya\n\nNanti......\n\nDia menemukan bahwa pahlawan itu adalah sang putri!!\n\nHagen Lace diam selama tiga detik: \"Awooo!\" Aku akan ambil hadiah dan langsung melamar! ”\n\nTag isi: Makanan, Cerita Manis, Fantasi Barat\n\nKata kunci: Tokoh utama: Ye Jianxiang, Kanasi ┃ Tokoh pendukung: ┃ Lainnya: Fantasi Barat, he, makanan gourmet\n\nRingkasan: Yang saya lihat adalah kamu, jadi semuanya adalah kamu\n\nTema: Makmur dan demokratis, beradab dan harmonis, tetap setia pada diri sendiri", "pm/h5vm"], ["Makanan yang dimasak di seberang pintu sangat enak, bagaimana saya bisa memecahkannya?", "Makanan yang dimasak di seberang jalan sangat lezat—bagaimana saya bisa memecahkannya?", "Zhi Rao Xiao Bing Gan", 1, "126.64", "210827", 5286, 218, "Ye Xiran memiliki kecemasan sosial ringan dan tidak bisa melihat orang lain berbicara.\n\nTapi penghuni baru di seberang jalan memasak hidangan lezat setiap hari, dan aromanya terdengar melalui celah hidungnya.\n\nDia tak bisa menahan diri untuk mengetuk pintu di seberang jalan, 'Aku bisa makan, makan, makan, makan...... Setelah lama.\n\nWajahnya memerah, telapak tangannya berkeringat.\n\nGadis di seberang toko dengan tepung di wajahnya tiba-tiba mengerutkan bibir, \"Aku baru saja membuat kue krim kecil, terlalu banyak untuk dihabiskan......", "am/h5i8"], ["Bantuan Ming", "Ming Chong", "Yao San", 0, "126.64", "210427", 9157, 262, "Chu Huan, satu-satunya putri keluarga Chu, tumbuh besar memegang berlian dan terkenal karena kejujurannya sejak kecil.\n\nTeman masa kecilnya hancur hati oleh Raja Laut, dan Chu Huan memutuskan untuk membalas untuknya.\n\n—\"bernama Yu Xiaoyue yang menipuku!\" ”\n\nChu Huan bergegas ke mansion, berkata uang tidak bisa membelinya, dan bertemu dengan itu.\n\nDia memiliki aura yang bermartabat, setiap gerakan membawa kesan kebangsawanan, dan kecantikannya sangat memikat.\n\nPihak lain berkata: Namaku Yu Yue.\n\nMenahan pikiran yang agak menarik itu, Chu Huan mengunci perhatian pada musuh, berpikir bahwa ini benar-benar sok—saat dia mencoba mendapatkan sedikit kasih sayang, dia bahkan menambahkan karakter kecil pada namanya dengan sangat intim.\n\nDia melancarkan serangan cepat, mengejar dengan ganas, menciptakan peluang di mana-mana, dan akhirnya mengalahkan surgawi itu dengan bersih.\n\nKeesokan harinya, dia memutuskan untuk putus dengan tegas dan secara khusus mengundang teman masa kecilnya untuk menonton.\n\nTak terduga, teman masa kecilku tampak ketakutan, suaranya gemetar: Yu Yu Yu Yu Yu, Presiden Yu?\n\nChu Huan: ???\n\nOrang tenang di sampingnya mengangkat bulu matanya yang tebal dan tersenyum tenang: Nama kakakku Yu Xiaoyue.\n\nBaru saat itu Chu Huan sadar bahwa ia telah mengejar orang yang salah.\n\nMencoba lari, tapi sudah terlambat. QAQ\n\n-\n\nPada hari kedua keluarga itu resmi bertemu, Yu Yue diseret ke ruang kerja oleh saudara perempuannya.\n\nYu Xiaoyue tampak licik: \"Akhirnya aku pura-pura jadi kakak ipar yang kau dapatkan sebagai raja laut. Di mana hadiahnya?\"\n\nYu Yue melemparkan dua kartu hitam dan memperingatkan: Jangan bilang siapa-siapa.\n\nYu Xiaoyue langsung mengambil megafon dan berteriak: \"Kakak ipar!\" Saudariku suka kamu, halo! Banyak! Tahun! Ayo!\n\n[Jatuh cinta padamu bukan keputusan spontan, tapi sesuatu yang sudah lama direncanakan. Aku menyukaimu sejak pandangan pertama. 】\n\n[Panduan Membaca]\n\nCerita ini juga dikenal sebagai: \"Bagaimana Gadis Manis yang Naif Terjebak dalam Perangkap Serigala Jahat Besar yang Licik\" \"Saya Pikir Saya Membalas Dendam pada Acupacom, Tapi Akhirnya Kosong Lagi?\" \"Aku tak pernah menyangka zaman sekarang secantik dewi, bagaimana aku harus melakukannya?\" \"Panduan Memanjakan Istrimu ke Surga\"\n\n*Tidak ada panduan menulis; skor negatif, kata-kata kasar, dan tindakan lain yang membuat penulis tidak nyaman dan rentan mengalami gangguan mental serta kegilaan. Jika Anda tidak menyukainya, silakan klik tanda X dan lepaskan satu sama lain.\n\n*Ini adalah cerita manis untuk dibaca bersama makanan, benar-benar bebas dari rasa gelisah.\n\n*Jaminan kualitas terjamin, wajib dimiliki untuk cerita manis. Moto kami adalah: romansa manis~\n\nTangkapan layar diambil pada 18/9/2020.\n\nTag isi: Kasih Sayang, Pasangan yang Cocok di Surga, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Chu Huan, Yu Yue (yue) ┃ Tokoh pendukung: Zhao Naonao, Yu Xiaoyue ┃ Lainnya: Banyak, tapi saya tidak akan menyebutkannya\n\nRingkasan: Lalu saya sadar saya mengejar orang yang salah QAQ\n\nTema: Menjelajahi cinta yang indah dan pengembangan diri", "pm/h3aJ"], ["Makanan ringan Taotie menyiarkan GL", "Camilan gourmet BL", "Liu Li Xian Cao", 1, "78.126.64", "201224", 2485, 270, "Sebagai keturunan Taotie dengan nafsu makan besar, dia adalah streamer makanan yang sempurna, bukan sekadar kelinci (pemakan palsu). Dan dia tidak akan naik berat badan.\n\nNamun penggemar dan orang yang lewat sering curiga dia memalsukan makanan, sampai suatu hari, dia muncul di siaran langsung Zongshi dan siaran di depan seluruh bangsa sambil makan nasi sepuluh jin. Setelah makan seharian, dia membuat semua orang di negara itu kelaparan.\n\nDi tahap akhir anoreksia, Fei Zong melihat dia berusaha menarik perhatian dan tak bisa menahan diri untuk mengejek: Apakah benar ada pecundang yang begitu tidak berguna di dunia ini?\n\nSetelah itu, ibunya, yang khawatir tentang kesehatannya, menghabiskan banyak uang untuk mengundang teh buah.\n\nGuocha menyelesaikan hidangan lezat tepat di depan Fei Zong yang terkenal itu.\n\nFei Zong tidak bergerak atau menjawab, dan ibunya berpikir bahkan mukbang terkuat di negara ini tidak bisa membangkitkan selera putrinya. Putrinya mungkin akan menghabiskan seluruh hidupnya dengan infus nutrisi.\n\nSampai Fei Zong mengambil secangkir dan menyesap air polos dari teh buah.\n\nDia menelan ludah dan perutnya keroncongan, berkata: Aku lapar.\n\nHidangan lezat disajikan satu per satu.\n\nGuocha mengira ia telah menyelesaikan misinya, menerima uang, dan bisa pergi.\n\nTapi orang-orang Fei menghentikannya.\n\nJadi Fei Zong mulai makan, menatap wajahnya saat makan, menelan makanannya dan memakannya.\n\nGuocha merinding dan menggigil di seluruh tubuh.\n\nApakah dia makan atau memakan orang?\n\nqaq Nyonya Taitai, kakek, ayah (kerakusan tua) manusia sangat menakutkan.\n\nCP: Taotie streamer muda x jenderal tahap akhir dengan lidah tajam dengan anoreksia.\n\nTag isi: Romansa urban, pasangan cinta-benci, cerita manis\n\nKata kunci: Tokoh utama: Teh Buah ~ Hiso (Hiba Hime)┃Tokoh pendukung:┃Lainnya:\n\nRingkasan: Keturunan Taotie vs. manusia Anoreksia tahap akhir\n\nTema: Mendukung agar tidak membuang makanan, dimulai dari taotie.", "h1Eu"], ["Buku Penagihan Hutang Lengkap di Enam Alam", "Buku Lengkap Penagihan Utang di Enam Alam", "Yao San", 1, "126.64", "201030", 2947, 123, "[Malas, santai, keren, dan spiritual× Crybaby bingung dan menggemaskan Roh Bambu]\n\nYuqing, yang tidak memiliki akar emosional, adalah orang yang dengan hormat dihormati oleh semua orang di Enam Alam saat melihatnya.\n\nSepasang mata santai melirik ke arah mereka, tanpa sadar cantik, selalu dengan sikap santai dan acuh tak acuh. Para abadi hanya berani mengamati dari kejauhan, bukan untuk mencari perhatian.\n\nKemudian, saya belajar bahwa jika ada yang menyentuh iblis kecil yang ditempatkan Dewa Tertinggi di jantung mereka, amarah itu bisa membuat segala sesuatu bergetar di bawah langit dan bumi.\n\nBaru setelah Majelis Alam Surgawi mengadakan jamuan untuk para abadi, para abadi menemukan bahwa kelembutan Dewa Tertinggi Yuqing telah diberikan kepada iblis kecil bernama Wuzhu itu.\n\n—\"Panas, aku akan biarkan dingin sebelum kamu makan.\" ”\n\n—\"Kalau ada duri, aku akan mencabutnya sebelum makan.\" ”\n\n—\"Mm, makan lagi, tunggu sebentar...... Aku bisa memakanmu sekarang. ”\n\nIblis kecil itu tampak lembut dan lemah, wajahnya memerah sampai telinga, menggigit bibir sambil menatap Gu Yu dengan sepasang mata cerah dan murni.\n\nGu Yushi mengubah suara, melingkarkan lengannya di pinggang, mendekat ke telinga Wu Zhu, dan tersenyum lembut: \"Jadi, kamu mau memakanku?\" ”\n\n***\n\nGu Yu Shi: Namanya Wuzhu, orang yang aku cintai. Dia adalah akar dari perasaan saya.\n\n1. Tuhan Yang Maha Tinggi sebenarnya adalah pribadi yang sangat lembut; sikap dinginnya hanyalah permukaan.\n\n2. Tokoh utama selalu manis, tetapi di dunia fana ada kisah cinta tragis Tokoh pendukung, yang manis dan memanjakan sejak dia memasuki alam iblis.\n\n3. Reservasi resep, taburan gula profesional, harap konsumsi tepat waktu.\n\n[Sorotan] Pembaruan harian / Pembaruan tetap pada pukul 18:00 / Pembaruan tambahan bervariasi / Weibo Penulis: Yao San\n\nTag isi: Supernatural, Penuh kasih, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Saat Hujan Gandum, bambu ┃ Tokoh pendukung: Iblis dan hantu ┃ Lainnya:\n\nRingkasan: Dia adalah akar cinta saya.", "h1lx"], ["Ratu dan selir", "Permaisuri dan Selir Mulia", "Tai Hen Chu Shang", 1, "126.64", "200702", 6858, 76, "Selamat atas ikatan dengan Sistem Pembiakan Konsort. Anda memiliki tiga alur cerita utama untuk dipilih:\n\nJadilah penyihir legendaris dan buka pencapaian \"Keindahan enam istana kalah dibandingkan dengan menteri favorit harem di antara tiga ribu itu.\"\n\nJadilah Perasis Fasih, membuka pencapaian \"cinta penuh gairah, hanya iri pada bebek mandarin, bukan yang abadi.\"\n\nEliminasi semua orang, dan kamu akan menjadi permaisuri. Buka pencapaian \"Perang dan Keindahan, Ilusi Memudar, Intrik Istana Adalah Terkuat\"\n\nSelir dengan malu-malu mengangkat tangan: Apakah ada rute keempat?\n\nSistem: Pemain yang terhormat, jika Anda belum puas, kami dapat membuka misi sampingan khusus seperti \"Pasangan Tercinta Pangeran yang Menakjubkan\" dan \"Istri Kecil Marquis\" untuk Anda pilih~ Silakan tinggalkan ulasan yang baik\n\nConsort: Sistemmu tidak bagus. Bagaimana dengan cara merayu gadis? Misalnya, menaklukkan permaisuri, atau menaklukkan gadis kecil?\n\nSistem:...@#*%... Para pemain yang terhormat, maaf, kami adalah game yang berfokus pada BG dan tidak menawarkan opsi romansa sesama jenis.\n\nKonsort: Tidak mendengarkan, tidak mendengar, tuli, dengan serangga kecil di dalam telinga\n\nSistem: Pemain diminta untuk memilih jalur strategi sesegera mungkin\n\nKonsort: Tidak, tidak, dasar yang melantunkan!\n\nIni adalah kisah tentang transmigrasi ke dalam game otome, tapi tidak mencintai wanita cantik daripada kecantikan.\n\nCP: Permaisuri× Selir Bangsawan, sejarah alternatif dan latar pribadi, tanpa otak dan logis, cerita manis murni tanpa pikir, kalau kamu tidak suka, muah~\n\nTag isi: Marquis Istana, Kasih Sayang, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Permaisuri dan Selir Bangsawan ┃ Tokoh pendukung: Selir Kekaisaran Shu (Permaisuri Kekaisaran) ┃ Lainnya: Imut dan manis", "h0kT"], ["Kamu harus menikah denganku", 0, "Jiao Tang Bai Cha", 0, "126.64", "200607", 16940, 305, "[Desainer licik dan lembut vs. pewaris tsundere yang menggoda]\n\nPada hari Yan Yiyun melompat payung ke Kementerian Perdagangan, setengah rombongan keluar untuk menyaksikan wanita cantik dan tinggi ini, bergosip di mana-mana secara pribadi, mengatakan bahwa dia adalah wanita kaya yang sah yang mewarisi tahta kekaisaran kelompok itu, dan tak terhitung orang mencoba mencengkeram kakinya.\n\nHanya Qi Zhen yang tetap tak tergerakkan, hanya ingin memenuhi tenggat waktu.\n\nSemua orang mengejeknya: Apa gunanya bekerja keras? Dia hanya desainer tingkat rendah.\n\nSampai mereka melihat Yan Yiyun mengikuti Qi Zhen, bergoyang mencoba menarik perhatiannya, bahkan bercanda dengan menukar isian Oreo-nya menjadi pasta gigi rasa mint, Qi Zhen sangat marah sampai tidak tahan lagi dan bertanya, \"Apa sebenarnya yang kamu coba lakukan?!\" ”\n\nYan Yiyun mengeluarkan selembar kertas lama yang terawat rapi dari tas LV-nya, air mata menggenang di matanya saat berkata, \"Bukankah kamu bilang ingin menikah denganku?\" ”\n\nGrup Gosip Perusahaan...... Itu meledak.\n\nTag isi: Romansa Urban, Kasih Sayang Eksklusif, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Qi Zhen, Yan Yiyun ┃ Tokoh pendukung: ┃ Lainnya:\n\nRingkasan: Tidak ada yang lebih manis dari kamu di dunia ini.\n\nTinjauan singkat atas karya\n\nQi Zhen dan Yan Yiyun bertemu saat mereka berteman masa kecil. Qi Zhen maju melindungi Yan Yiyun yang dibully itu. Yan Yiyun pergi ke luar negeri, dan setelah sepuluh tahun berpisah, segalanya berubah saat mereka bertemu...... Setelah serangkaian kejutan dan kesalahpahaman, keduanya akhirnya kembali bersama dan menjalani kehidupan yang bahagia.\n\nKisah ini menceritakan kisah dua kekasih masa kecil yang tumbuh dewasa dan menemukan bahwa yang lain masih cinta sejati mereka. Ini adalah kisah manis yang sempurna untuk dibaca sebelum tidur dan setelah makan.", "hzPO"], ["GL yang dimanjakan", "Pampering GL", "Su Jiu", 1, "126.64", "190325", 20020, 114, "Orang terkaya di Kota Yuzhou, keluarga Fang, memiliki putri kesembilan yang berharga, Fang Baobao, yang menggemaskan dan polos, dengan kekayaan keluarga yang kuat. Jika ada putri dalam keluarga itu, seratus lainnya akan mencarinya.\n\nSayangnya, keluarga Fang punya delapan saudara laki-laki. Para pemuda berbakat Kota Yuzhou telah melewati banyak rintangan. Hah, di mana Nona Kesembilan?\n\nZhongqing tersenyum tipis: Aku sudah membawanya.\n\nSaudara-saudara: Hanya waspada terhadap pria! Salah perhitungan!\n\nTanda merah kunci:\n\n(1): Novel makanan, profesi favorit saya adalah memasak\n\n(2): Cerita pendek manis kehidupan sehari-hari\n\n(3): Kasih sayang pada Fang Baobao\n\nTag isi: Cerita Manis yang Lezat\n\nKata kunci: Tokoh utama: Affection, Fang Baobao ┃ Tokoh pendukung: ┃ Lainnya:", "huHb"], ["Budidaya Keabadian: Memelihara Cat GL", "Budidaya: Cat Raising GL", "Yun Wang Ran", 1, "100.126.64", "190217", 19614, 718, "Panduan Membaca Sederhana: Novel Kultivasi\n\nCP — Catnip dan Cat (Kultivasi, keduanya dalam bentuk manusia, jangan panik~)\n\n[Catnip adalah tanaman yang bisa diminum dan dipeluk kucing saat mencium baunya]\n\nCerita ini terutama menceritakan kisah seekor kucing serius yang bertemu dengan catnip yang memang ditakdirkan untuknya, tak bisa menahan diri untuk semakin dekat, dan akhirnya tertangkap~\n\nAda curang, makanan abadi yang tidak masuk akal, tapi tentu saja, yang utama adalah terus berusaha keras untuk menjadi manis~~~\n\nTag isi: Budidaya Xianxia, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Lin Mianmian, Yuan Zhaoyang ┃ Tokoh pendukung: ┃ Lainnya:", "htMk"], ["Kamu mau membohongi anakku lagi GL", "Lalu mencoba menipu anak saya GL", "Ye Suan Xiao Yao", 0, "126.64", "181023", 10015, 25, "Utang romantis delapan tahun lalu datang mengetuk.\n\nXia Xiangwan tidak berpikir wanita agresif ini bermaksud baik.\n\nPasti untuk mencuri anaknya!\n\n\"Bu, Guru Shen bilang ini rapat orang tua-guru!\"\n\nXia Xiangwan tampak benar-benar putus asa.\n\nTokoh wanita yang psikopat dengan paranoia persenioritas dan episode kedutan yang sering melarikan diri dari bisnis keluarga untuk menjadi guru di sudut terpencil\n\nTips:\n\nTidak ada dasar ilmiah untuk hal ini.\n\nPernikahan sesama jenis diperbolehkan.\n\nAnak perempuan melahirkan anak. (Jangan tanya bagaimana aku melahirkan, itu lahir dalam waktu singkat)\n\nTag isi: Rekonsiliasi Cermin Rusak, Twist of Fate, Makanan, Cerita Manis\n\nKata kunci: Tokoh utama: Xia Xiangwan, Shen Si ┃ Tokoh pendukung: ┃ Lainnya:", "hrjV"], ["Toko Makanan [GL]", "Gudang [GL]", "Shu Zi Qing", 0, "126.64", "170207", 4808, 86, "Menggoreng wajan, menumis, menggoreng dalam minyak dalam, mengukus, merebus, merebus, merebus dan merebus daging babi, menumis, dan meresap.\n\nBahan-bahan, panas, bumbu—reaksi luar biasa mulai berhasil difermentasi.\n\nIndra rasa yang berdetak merekam rasa kamu dan aku yang mencintai Qing.\n\nKehangatan dan dinginnya orang-orang, berbagai sisi kehidupan, semuanya lebih baik daripada makanan lezat di meja. Hanya setelah melewati kesulitan barulah ada kelezatan yang lezat.\n\nDari semua hal di dunia, hanya makanan yang baik dan cinta yang tidak boleh ditinggalkan.\n\nPasangan utama: Koki Jepang yang buruk vs gadis pekerja yang tangguh secara alami\n\nJika pasangan kedua berpasangan, Ji (bersemangat?) Dasar?) Penuh sampai habis.\n\n～~～~～~～~～~～~～~～~～~～~～〖. Pra-Pembacaan Zona Aman Ranjau. 〗～~～~～~～~～~～~～~～~～~～\n\n1. Cerita ini berformat 1 lawan 1, mengikuti gaya romansa manis khas Xiaoshu. Selain pasangan utama, ada banyak pasangan sekunder, termasuk BG dan GL.\n\n2. Cerita ini mengikuti jalur cerita yang hangat dan manis untuk kehidupan sehari-hari, dengan festival yang berfokus pada pekerjaan dan kehidupan sehari-hari.\n\n3. Ini adalah novel kuliner, yang terutama menggambarkan masakan Jepang dengan masakan Cina sebagai pelengkap. Selain itu, seringkali menggambarkan beberapa aspek budaya rakyat Jepang. Tolong baca dengan rasional. Mereka yang tidak menyukainya, pemuda yang marah, dan troll sebaiknya segera mundur.\n\n4. Jaminan kualitas dijamin, pembaruan rutin, setidaknya empat pembaruan per minggu, dengan pembaruan tambahan jika memungkinkan.\n\nTag isi: Makanan, Cerita Manis, Takdir Kota, Kehidupan Inspiratif\n\nKata kunci: Tokoh utama: Han Weiji (Kiriha Miki), Meng Yixuan ┃ Tokoh pendukung: An Chenyue, Su Yuan, Mo Lin, Huo Yan, Liu Lu, YUI, He Yuqing, Tomomi Moritaka, Han Yucheng (ayah Han), Kiriha Naho (ibu Han), Han Weiyang (saudara Han), Meng Dahai, Jin Feng, Meng Zeyi, Meng Zeyong, Kanai Tou, Wang Kun (paman), Higashida Naoki, Aiba Reina, Hasegawa Ryuji, dan lainnya ┃ Lainnya: Masakan Jepang, selera manusia, Budaya terintegrasi", "5561"]];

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
const GS: number[] = [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 2, 6, 6];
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
