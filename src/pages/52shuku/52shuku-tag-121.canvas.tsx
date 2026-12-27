import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Manis dan dimanja · Tokoh utama uke";
const SUMMARY = "Rak tag Manis dan dimanja · Tokoh utama uke katalog novel GL 52shuku: 17 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Manis dan dimanja · Tokoh utama uke";
const SUB = "17 novel · tag Manis dan dimanja · Tokoh utama uke · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key": "home", "title": "Rak Novel GL", "sub": "Beranda katalog", "url": "/", "current": false}, {"key": "tags", "title": "Rak tag", "sub": "Semua rak tag", "url": "/#rak-tag", "current": false}, {"key": "t000", "title": "Yuri modern · Dunia hiburan", "sub": "447 novel", "url": "/52shuku/52shuku-tag-000/", "current": false}, {"key": "t001", "title": "Yuri zaman kuno", "sub": "447 novel", "url": "/52shuku/52shuku-tag-001/", "current": false}, {"key": "t002", "title": "Manis dan dimanja", "sub": "438 novel", "url": "/52shuku/52shuku-tag-002/", "current": false}, {"key": "t003", "title": "Yuri modern", "sub": "437 novel", "url": "/52shuku/52shuku-tag-003/", "current": false}, {"key": "t004", "title": "Yuri modern · Cinta pada satu orang", "sub": "435 novel", "url": "/52shuku/52shuku-tag-004/", "current": false}, {"key": "t005", "title": "Cinta pada satu orang", "sub": "430 novel", "url": "/52shuku/52shuku-tag-005/", "current": false}, {"key": "t006", "title": "Yuri modern · Manis dan dimanja", "sub": "429 novel", "url": "/52shuku/52shuku-tag-006/", "current": false}, {"key": "t007", "title": "Kehidupan sekolah", "sub": "428 novel", "url": "/52shuku/52shuku-tag-007/", "current": false}, {"key": "t008", "title": "Jodoh yang serasi", "sub": "417 novel", "url": "/52shuku/52shuku-tag-008/", "current": false}, {"key": "t009", "title": "Dua tokoh sama-sama kuat", "sub": "407 novel", "url": "/52shuku/52shuku-tag-009/", "current": false}, {"key": "t010", "title": "Manis dan dimanja · Cinta pada satu orang", "sub": "394 novel", "url": "/52shuku/52shuku-tag-010/", "current": false}, {"key": "t011", "title": "Manis dan dimanja · Masuk ke dunia novel", "sub": "393 novel", "url": "/52shuku/52shuku-tag-011/", "current": false}, {"key": "t012", "title": "Sistem", "sub": "390 novel", "url": "/52shuku/52shuku-tag-012/", "current": false}, {"key": "t013", "title": "Rujuk kembali", "sub": "378 novel", "url": "/52shuku/52shuku-tag-013/", "current": false}, {"key": "t014", "title": "Dunia hiburan · Manis dan dimanja", "sub": "367 novel", "url": "/52shuku/52shuku-tag-014/", "current": false}, {"key": "t015", "title": "CEO keluarga kaya", "sub": "364 novel", "url": "/52shuku/52shuku-tag-015/", "current": false}, {"key": "t016", "title": "Pasangan lebih muda", "sub": "364 novel", "url": "/52shuku/52shuku-tag-016/", "current": false}, {"key": "t017", "title": "Tokoh utama uke", "sub": "356 novel", "url": "/52shuku/52shuku-tag-017/", "current": false}, {"key": "t018", "title": "Masuk ke dunia novel", "sub": "355 novel", "url": "/52shuku/52shuku-tag-018/", "current": false}, {"key": "t019", "title": "Saling seme", "sub": "333 novel", "url": "/52shuku/52shuku-tag-019/", "current": false}, {"key": "t020", "title": "Jodoh yang serasi · Manis dan dimanja", "sub": "324 novel", "url": "/52shuku/52shuku-tag-020/", "current": false}, {"key": "t021", "title": "Penyelamatan", "sub": "313 novel", "url": "/52shuku/52shuku-tag-021/", "current": false}, {"key": "t022", "title": "Xianxia", "sub": "307 novel", "url": "/52shuku/52shuku-tag-022/", "current": false}, {"key": "t023", "title": "Tokoh utama seme", "sub": "306 novel", "url": "/52shuku/52shuku-tag-023/", "current": false}, {"key": "t024", "title": "Lintas dunia cepat", "sub": "273 novel", "url": "/52shuku/52shuku-tag-024/", "current": false}, {"key": "t025", "title": "Manis dan dimanja · Lintas dunia cepat", "sub": "270 novel", "url": "/52shuku/52shuku-tag-025/", "current": false}, {"key": "t026", "title": "Wanita dewasa anggun", "sub": "248 novel", "url": "/52shuku/52shuku-tag-026/", "current": false}, {"key": "t027", "title": "Kehidupan kota", "sub": "245 novel", "url": "/52shuku/52shuku-tag-027/", "current": false}, {"key": "t028", "title": "Cinta pada satu orang · Jodoh yang serasi", "sub": "244 novel", "url": "/52shuku/52shuku-tag-028/", "current": false}, {"key": "t029", "title": "Musuh yang jadi kekasih", "sub": "242 novel", "url": "/52shuku/52shuku-tag-029/", "current": false}, {"key": "t030", "title": "Manis dan dimanja · ABO", "sub": "237 novel", "url": "/52shuku/52shuku-tag-030/", "current": false}, {"key": "t031", "title": "Sistem · Lintas dunia cepat", "sub": "237 novel", "url": "/52shuku/52shuku-tag-031/", "current": false}, {"key": "t032", "title": "Tokoh pendukung wanita", "sub": "237 novel", "url": "/52shuku/52shuku-tag-032/", "current": false}, {"key": "t033", "title": "Yuri modern · Kehidupan kota", "sub": "234 novel", "url": "/52shuku/52shuku-tag-033/", "current": false}, {"key": "t034", "title": "Rujuk kembali · Cinta pada satu orang", "sub": "225 novel", "url": "/52shuku/52shuku-tag-034/", "current": false}, {"key": "t035", "title": "ABO", "sub": "224 novel", "url": "/52shuku/52shuku-tag-035/", "current": false}, {"key": "t036", "title": "Pasangan lebih muda · Manis dan dimanja", "sub": "224 novel", "url": "/52shuku/52shuku-tag-036/", "current": false}, {"key": "t037", "title": "Wanita menyamar jadi pria", "sub": "216 novel", "url": "/52shuku/52shuku-tag-037/", "current": false}, {"key": "t038", "title": "Dunia hiburan", "sub": "215 novel", "url": "/52shuku/52shuku-tag-038/", "current": false}, {"key": "t039", "title": "Yuri modern · Masuk ke dunia novel", "sub": "213 novel", "url": "/52shuku/52shuku-tag-039/", "current": false}, {"key": "t040", "title": "Dua tokoh sama-sama kuat · Manis dan dimanja", "sub": "205 novel", "url": "/52shuku/52shuku-tag-040/", "current": false}, {"key": "t041", "title": "Bertani dan membangun hidup", "sub": "201 novel", "url": "/52shuku/52shuku-tag-041/", "current": false}, {"key": "t042", "title": "Menyesal setelah ditinggal", "sub": "201 novel", "url": "/52shuku/52shuku-tag-042/", "current": false}, {"key": "t043", "title": "Cinta diam-diam", "sub": "200 novel", "url": "/52shuku/52shuku-tag-043/", "current": false}, {"key": "t044", "title": "Yuri zaman kuno · Manis dan dimanja", "sub": "200 novel", "url": "/52shuku/52shuku-tag-044/", "current": false}, {"key": "t045", "title": "Ruang dimensi pribadi", "sub": "195 novel", "url": "/52shuku/52shuku-tag-045/", "current": false}, {"key": "t046", "title": "Melahirkan anak", "sub": "181 novel", "url": "/52shuku/52shuku-tag-046/", "current": false}, {"key": "t047", "title": "Tokoh tumbal", "sub": "168 novel", "url": "/52shuku/52shuku-tag-047/", "current": false}, {"key": "t048", "title": "Teman masa kecil", "sub": "155 novel", "url": "/52shuku/52shuku-tag-048/", "current": false}, {"key": "t049", "title": "Cinta penuh derita", "sub": "148 novel", "url": "/52shuku/52shuku-tag-049/", "current": false}, {"key": "t050", "title": "Nikah dulu, cinta kemudian", "sub": "143 novel", "url": "/52shuku/52shuku-tag-050/", "current": false}, {"key": "t051", "title": "Penggoda", "sub": "130 novel", "url": "/52shuku/52shuku-tag-051/", "current": false}, {"key": "t052", "title": "Disukai semua orang", "sub": "127 novel", "url": "/52shuku/52shuku-tag-052/", "current": false}, {"key": "t053", "title": "Kiamat", "sub": "121 novel", "url": "/52shuku/52shuku-tag-053/", "current": false}, {"key": "t054", "title": "Fanfiksi Harry Potter", "sub": "108 novel", "url": "/52shuku/52shuku-tag-054/", "current": false}, {"key": "t055", "title": "Masuk ke dunia novel · Sistem", "sub": "108 novel", "url": "/52shuku/52shuku-tag-055/", "current": false}, {"key": "t056", "title": "Pasangan lebih muda · Yuri modern", "sub": "108 novel", "url": "/52shuku/52shuku-tag-056/", "current": false}, {"key": "t057", "title": "Bunga di puncak (sosok dingin)", "sub": "106 novel", "url": "/52shuku/52shuku-tag-057/", "current": false}, {"key": "t058", "title": "Dua tokoh sama-sama kuat · Yuri modern", "sub": "100 novel", "url": "/52shuku/52shuku-tag-058/", "current": false}, {"key": "t059", "title": "Cinta dan benci", "sub": "98 novel", "url": "/52shuku/52shuku-tag-059/", "current": false}, {"key": "t060", "title": "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "sub": "97 novel", "url": "/52shuku/52shuku-tag-060/", "current": false}, {"key": "t061", "title": "Dunia hiburan · Rujuk kembali", "sub": "95 novel", "url": "/52shuku/52shuku-tag-061/", "current": false}, {"key": "t062", "title": "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "sub": "95 novel", "url": "/52shuku/52shuku-tag-062/", "current": false}, {"key": "t063", "title": "CEO dominan", "sub": "94 novel", "url": "/52shuku/52shuku-tag-063/", "current": false}, {"key": "t064", "title": "Kuliner", "sub": "92 novel", "url": "/52shuku/52shuku-tag-064/", "current": false}, {"key": "t065", "title": "Tokoh wanita kuat", "sub": "90 novel", "url": "/52shuku/52shuku-tag-065/", "current": false}, {"key": "t066", "title": "Bangkit dari keterpurukan", "sub": "87 novel", "url": "/52shuku/52shuku-tag-066/", "current": false}, {"key": "t067", "title": "Setia seperti anjing", "sub": "87 novel", "url": "/52shuku/52shuku-tag-067/", "current": false}, {"key": "t068", "title": "Pemalas", "sub": "85 novel", "url": "/52shuku/52shuku-tag-068/", "current": false}, {"key": "t069", "title": "Dua tokoh sama-sama kuat · Cinta pada satu orang", "sub": "83 novel", "url": "/52shuku/52shuku-tag-069/", "current": false}, {"key": "t070", "title": "Antariksa", "sub": "81 novel", "url": "/52shuku/52shuku-tag-070/", "current": false}, {"key": "t071", "title": "Manis dan dimanja · Kehidupan sekolah", "sub": "78 novel", "url": "/52shuku/52shuku-tag-071/", "current": false}, {"key": "t072", "title": "Yuri zaman kuno · Wanita menyamar jadi pria", "sub": "73 novel", "url": "/52shuku/52shuku-tag-072/", "current": false}, {"key": "t073", "title": "Balas dendam", "sub": "69 novel", "url": "/52shuku/52shuku-tag-073/", "current": false}, {"key": "t074", "title": "Yuri zaman kuno · Cinta pada satu orang", "sub": "68 novel", "url": "/52shuku/52shuku-tag-074/", "current": false}, {"key": "t075", "title": "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "sub": "66 novel", "url": "/52shuku/52shuku-tag-075/", "current": false}, {"key": "t076", "title": "Kehilangan ingatan", "sub": "65 novel", "url": "/52shuku/52shuku-tag-076/", "current": false}, {"key": "t077", "title": "Cinta pada satu orang · Masuk ke dunia novel", "sub": "62 novel", "url": "/52shuku/52shuku-tag-077/", "current": false}, {"key": "t078", "title": "Siaran langsung", "sub": "60 novel", "url": "/52shuku/52shuku-tag-078/", "current": false}, {"key": "t079", "title": "Cinta pertama yang tak terlupakan", "sub": "59 novel", "url": "/52shuku/52shuku-tag-079/", "current": false}, {"key": "t080", "title": "Hewan peliharaan lucu", "sub": "59 novel", "url": "/52shuku/52shuku-tag-080/", "current": false}, {"key": "t081", "title": "Dari zaman kuno ke masa kini", "sub": "56 novel", "url": "/52shuku/52shuku-tag-081/", "current": false}, {"key": "t082", "title": "Dua tokoh sama-sama kuat · Yuri zaman kuno", "sub": "56 novel", "url": "/52shuku/52shuku-tag-082/", "current": false}, {"key": "t083", "title": "Permainan tanpa batas", "sub": "55 novel", "url": "/52shuku/52shuku-tag-083/", "current": false}, {"key": "t084", "title": "Yuri modern · Rujuk kembali", "sub": "55 novel", "url": "/52shuku/52shuku-tag-084/", "current": false}, {"key": "t085", "title": "Zombie", "sub": "54 novel", "url": "/52shuku/52shuku-tag-085/", "current": false}, {"key": "t086", "title": "Dunia kerja", "sub": "51 novel", "url": "/52shuku/52shuku-tag-086/", "current": false}, {"key": "t087", "title": "Pengganti", "sub": "51 novel", "url": "/52shuku/52shuku-tag-087/", "current": false}, {"key": "t088", "title": "Yuri modern · Kehidupan sekolah", "sub": "51 novel", "url": "/52shuku/52shuku-tag-088/", "current": false}, {"key": "t089", "title": "Lidah tajam", "sub": "47 novel", "url": "/52shuku/52shuku-tag-089/", "current": false}, {"key": "t090", "title": "Yuri modern · Tokoh utama uke", "sub": "45 novel", "url": "/52shuku/52shuku-tag-090/", "current": false}, {"key": "t091", "title": "Yuri zaman kuno · Yuri modern", "sub": "44 novel", "url": "/52shuku/52shuku-tag-091/", "current": false}, {"key": "t092", "title": "Cerita era lampau", "sub": "43 novel", "url": "/52shuku/52shuku-tag-092/", "current": false}, {"key": "t093", "title": "Fantasi Barat", "sub": "41 novel", "url": "/52shuku/52shuku-tag-093/", "current": false}, {"key": "t094", "title": "Cinta pada satu orang · Pasangan lebih muda", "sub": "40 novel", "url": "/52shuku/52shuku-tag-094/", "current": false}, {"key": "t095", "title": "Anak kesayangan langit", "sub": "39 novel", "url": "/52shuku/52shuku-tag-095/", "current": false}, {"key": "t096", "title": "Guru dan murid", "sub": "38 novel", "url": "/52shuku/52shuku-tag-096/", "current": false}, {"key": "t097", "title": "Licik di balik senyum", "sub": "36 novel", "url": "/52shuku/52shuku-tag-097/", "current": false}, {"key": "t098", "title": "Yandere", "sub": "36 novel", "url": "/52shuku/52shuku-tag-098/", "current": false}, {"key": "t099", "title": "Era Republik Tiongkok", "sub": "34 novel", "url": "/52shuku/52shuku-tag-099/", "current": false}, {"key": "t100", "title": "Kultivasi", "sub": "33 novel", "url": "/52shuku/52shuku-tag-100/", "current": false}, {"key": "t101", "title": "Manis dan dimanja · Bertani dan membangun hidup", "sub": "33 novel", "url": "/52shuku/52shuku-tag-101/", "current": false}, {"key": "t102", "title": "Intrik kekuasaan", "sub": "29 novel", "url": "/52shuku/52shuku-tag-102/", "current": false}, {"key": "t103", "title": "Yuri modern · Sistem", "sub": "28 novel", "url": "/52shuku/52shuku-tag-103/", "current": false}, {"key": "t104", "title": "Reuni setelah lama berpisah", "sub": "26 novel", "url": "/52shuku/52shuku-tag-104/", "current": false}, {"key": "t105", "title": "Dunia pascakiamat tandus", "sub": "25 novel", "url": "/52shuku/52shuku-tag-105/", "current": false}, {"key": "t106", "title": "Manis dan dimanja · Sistem", "sub": "25 novel", "url": "/52shuku/52shuku-tag-106/", "current": false}, {"key": "t107", "title": "Keduanya terlahir kembali", "sub": "24 novel", "url": "/52shuku/52shuku-tag-107/", "current": false}, {"key": "t108", "title": "Intrik istana", "sub": "23 novel", "url": "/52shuku/52shuku-tag-108/", "current": false}, {"key": "t109", "title": "Metafisika", "sub": "23 novel", "url": "/52shuku/52shuku-tag-109/", "current": false}, {"key": "t110", "title": "Manis dan dimanja · CEO keluarga kaya", "sub": "22 novel", "url": "/52shuku/52shuku-tag-110/", "current": false}, {"key": "t111", "title": "Fantasi oriental", "sub": "21 novel", "url": "/52shuku/52shuku-tag-111/", "current": false}, {"key": "t112", "title": "Manis dan dimanja · Xianxia", "sub": "21 novel", "url": "/52shuku/52shuku-tag-112/", "current": false}, {"key": "t113", "title": "Lintas anime", "sub": "20 novel", "url": "/52shuku/52shuku-tag-113/", "current": false}, {"key": "t114", "title": "Fanfiksi Naruto", "sub": "19 novel", "url": "/52shuku/52shuku-tag-114/", "current": false}, {"key": "t115", "title": "Fanfiksi Prince of Tennis", "sub": "19 novel", "url": "/52shuku/52shuku-tag-115/", "current": false}, {"key": "t116", "title": "Investigasi kriminal", "sub": "19 novel", "url": "/52shuku/52shuku-tag-116/", "current": false}, {"key": "t117", "title": "Membaca pikiran", "sub": "18 novel", "url": "/52shuku/52shuku-tag-117/", "current": false}, {"key": "t118", "title": "Mengelola usaha", "sub": "18 novel", "url": "/52shuku/52shuku-tag-118/", "current": false}, {"key": "t119", "title": "Dunia hiburan Korea", "sub": "17 novel", "url": "/52shuku/52shuku-tag-119/", "current": false}, {"key": "t120", "title": "Esports", "sub": "17 novel", "url": "/52shuku/52shuku-tag-120/", "current": false}, {"key": "t121", "title": "Manis dan dimanja · Tokoh utama uke", "sub": "17 novel", "url": "/52shuku/52shuku-tag-121/", "current": true}, {"key": "t122", "title": "Yuri modern · CEO keluarga kaya", "sub": "17 novel", "url": "/52shuku/52shuku-tag-122/", "current": false}, {"key": "t123", "title": "Yuri modern · Dunia kerja", "sub": "17 novel", "url": "/52shuku/52shuku-tag-123/", "current": false}, {"key": "t124", "title": "Dibenci semua orang", "sub": "15 novel", "url": "/52shuku/52shuku-tag-124/", "current": false}, {"key": "t125", "title": "Identitas rahasia", "sub": "15 novel", "url": "/52shuku/52shuku-tag-125/", "current": false}, {"key": "t126", "title": "Manis dan dimanja · Kuliner", "sub": "15 novel", "url": "/52shuku/52shuku-tag-126/", "current": false}, {"key": "t127", "title": "Manis dan dimanja · Melahirkan anak", "sub": "15 novel", "url": "/52shuku/52shuku-tag-127/", "current": false}, {"key": "t128", "title": "Kesayangan semua orang", "sub": "14 novel", "url": "/52shuku/52shuku-tag-128/", "current": false}, {"key": "t129", "title": "Fanfiksi Impian Paviliun Merah", "sub": "13 novel", "url": "/52shuku/52shuku-tag-129/", "current": false}, {"key": "t130", "title": "Sentinel dan Guide", "sub": "12 novel", "url": "/52shuku/52shuku-tag-130/", "current": false}, {"key": "t131", "title": "Fanfiksi Detektif Conan", "sub": "11 novel", "url": "/52shuku/52shuku-tag-131/", "current": false}, {"key": "t132", "title": "Membangun infrastruktur", "sub": "11 novel", "url": "/52shuku/52shuku-tag-132/", "current": false}, {"key": "t133", "title": "Tukar jiwa", "sub": "11 novel", "url": "/52shuku/52shuku-tag-133/", "current": false}, {"key": "t134", "title": "Lintas film Barat", "sub": "10 novel", "url": "/52shuku/52shuku-tag-134/", "current": false}, {"key": "t135", "title": "Zaman purba mitologis", "sub": "10 novel", "url": "/52shuku/52shuku-tag-135/", "current": false}, {"key": "t136", "title": "Intrik rumah tangga bangsawan", "sub": "9 novel", "url": "/52shuku/52shuku-tag-136/", "current": false}, {"key": "t137", "title": "Juara kelas", "sub": "8 novel", "url": "/52shuku/52shuku-tag-137/", "current": false}, {"key": "t138", "title": "Merebut paksa", "sub": "8 novel", "url": "/52shuku/52shuku-tag-138/", "current": false}, {"key": "t139", "title": "Ujian kekaisaran", "sub": "8 novel", "url": "/52shuku/52shuku-tag-139/", "current": false}, {"key": "t140", "title": "Bangsa serangga", "sub": "7 novel", "url": "/52shuku/52shuku-tag-140/", "current": false}, {"key": "t141", "title": "Detektif", "sub": "7 novel", "url": "/52shuku/52shuku-tag-141/", "current": false}, {"key": "t142", "title": "Dunia perempuan berkuasa", "sub": "7 novel", "url": "/52shuku/52shuku-tag-142/", "current": false}];
const TAGS: string[] = ["Yuri modern · Dunia hiburan", "Yuri zaman kuno", "Manis dan dimanja", "Yuri modern", "Yuri modern · Cinta pada satu orang", "Cinta pada satu orang", "Yuri modern · Manis dan dimanja", "Kehidupan sekolah", "Jodoh yang serasi", "Dua tokoh sama-sama kuat", "Manis dan dimanja · Cinta pada satu orang", "Manis dan dimanja · Masuk ke dunia novel", "Sistem", "Rujuk kembali", "Dunia hiburan · Manis dan dimanja", "CEO keluarga kaya", "Pasangan lebih muda", "Tokoh utama uke", "Masuk ke dunia novel", "Saling seme", "Jodoh yang serasi · Manis dan dimanja", "Penyelamatan", "Xianxia", "Tokoh utama seme", "Lintas dunia cepat", "Manis dan dimanja · Lintas dunia cepat", "Wanita dewasa anggun", "Kehidupan kota", "Cinta pada satu orang · Jodoh yang serasi", "Musuh yang jadi kekasih", "Manis dan dimanja · ABO", "Sistem · Lintas dunia cepat", "Tokoh pendukung wanita", "Yuri modern · Kehidupan kota", "Rujuk kembali · Cinta pada satu orang", "ABO", "Pasangan lebih muda · Manis dan dimanja", "Wanita menyamar jadi pria", "Dunia hiburan", "Yuri modern · Masuk ke dunia novel", "Dua tokoh sama-sama kuat · Manis dan dimanja", "Bertani dan membangun hidup", "Menyesal setelah ditinggal", "Cinta diam-diam", "Yuri zaman kuno · Manis dan dimanja", "Ruang dimensi pribadi", "Melahirkan anak", "Tokoh tumbal", "Teman masa kecil", "Cinta penuh derita", "Nikah dulu, cinta kemudian", "Penggoda", "Disukai semua orang", "Kiamat", "Fanfiksi Harry Potter", "Masuk ke dunia novel · Sistem", "Pasangan lebih muda · Yuri modern", "Bunga di puncak (sosok dingin)", "Dua tokoh sama-sama kuat · Yuri modern", "Cinta dan benci", "Manis dan dimanja · Masuk ke dunia novel · Yuri modern", "Dunia hiburan · Rujuk kembali", "Manis dan dimanja · Cinta pada satu orang · Yuri modern", "CEO dominan", "Kuliner", "Tokoh wanita kuat", "Bangkit dari keterpurukan", "Setia seperti anjing", "Pemalas", "Dua tokoh sama-sama kuat · Cinta pada satu orang", "Antariksa", "Manis dan dimanja · Kehidupan sekolah", "Yuri zaman kuno · Wanita menyamar jadi pria", "Balas dendam", "Yuri zaman kuno · Cinta pada satu orang", "Manis dan dimanja · Cinta pada satu orang · Dunia hiburan", "Kehilangan ingatan", "Cinta pada satu orang · Masuk ke dunia novel", "Siaran langsung", "Cinta pertama yang tak terlupakan", "Hewan peliharaan lucu", "Dari zaman kuno ke masa kini", "Dua tokoh sama-sama kuat · Yuri zaman kuno", "Permainan tanpa batas", "Yuri modern · Rujuk kembali", "Zombie", "Dunia kerja", "Pengganti", "Yuri modern · Kehidupan sekolah", "Lidah tajam", "Yuri modern · Tokoh utama uke", "Yuri zaman kuno · Yuri modern", "Cerita era lampau", "Fantasi Barat", "Cinta pada satu orang · Pasangan lebih muda", "Anak kesayangan langit", "Guru dan murid", "Licik di balik senyum", "Yandere", "Era Republik Tiongkok", "Kultivasi", "Manis dan dimanja · Bertani dan membangun hidup", "Intrik kekuasaan", "Yuri modern · Sistem", "Reuni setelah lama berpisah", "Dunia pascakiamat tandus", "Manis dan dimanja · Sistem", "Keduanya terlahir kembali", "Intrik istana", "Metafisika", "Manis dan dimanja · CEO keluarga kaya", "Fantasi oriental", "Manis dan dimanja · Xianxia", "Lintas anime", "Fanfiksi Naruto", "Fanfiksi Prince of Tennis", "Investigasi kriminal", "Membaca pikiran", "Mengelola usaha", "Dunia hiburan Korea", "Esports", "Manis dan dimanja · Tokoh utama uke", "Yuri modern · CEO keluarga kaya", "Yuri modern · Dunia kerja", "Dibenci semua orang", "Identitas rahasia", "Manis dan dimanja · Kuliner", "Manis dan dimanja · Melahirkan anak", "Kesayangan semua orang", "Fanfiksi Impian Paviliun Merah", "Sentinel dan Guide", "Fanfiksi Detektif Conan", "Membangun infrastruktur", "Tukar jiwa", "Lintas film Barat", "Zaman purba mitologis", "Intrik rumah tangga bangsawan", "Juara kelas", "Merebut paksa", "Ujian kekaisaran", "Bangsa serangga", "Detektif", "Dunia perempuan berkuasa"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Buku Harian Pengamatan Kucing GL", "Buku harian observasi kucing GL", "Xia Ye Ju", 0, "17.80.121", "261114", 188, 6, "Xu Mi adalah seekor kucing. Baru-baru ini, saat melewati sebuah jalan, dia melihat seorang manusia diam-diam menangis.\n\nMi berdiri di depan manusia itu: \"Meong meong meong?\" ”\n\nBahkan jika Mi menghiburnya, manusia tidak akan mengerti.\n\nTapi kenapa manusia mengambil Mi tanpa memperhatikan?\n\nMi memperhatikan bahwa manusia tampaknya memberinya makanan lezat dan rumah yang hangat.\n\nTag isi: Cinta yang Setia, Cerita Manis, Hewan Peliharaan Lucu\n\nTokoh utama: Xu Mi, He Zhitang\n\nRingkasan: Buku harian pengamatan kucing\n\nTema: Temukan dirimu", "14_b/bkfTO"], ["Saya tidak tertarik pada takhta", "Aku tidak tertarik pada tahta", "Shen Lin Yu", 1, "17.52.142.121", "261013", 910, 25, "Ketika aku diadopsi oleh Permaisuri Dowager, aku sudah berusia sepuluh tahun. Dibandingkan dengan tiga kakak perempuan yang tumbuh di bawah asuhannya dan adik perempuan yang dia kandung sendiri, aku tidak dihargai.\n\nJadi, aku tidak pernah memikirkan posisi itu; yang aku inginkan hanyalah bebas berkeliaran dan menikmati gunung serta sungai, tapi tidak ada saudara perempuanku yang percaya.\n\nDi musim semi, saat keluar untuk jalan-jalan musim semi, ia secara tak terduga bertemu putri kelima yang telah disandera. Setelah menyelamatkannya, ia merasa dirugikan dengan baik: \"Hanya karena aku anak kandung ibu kaisar, apakah putri keempat ingin membunuhku?\" ”\n\nSaya terdiam dan terdiam.\n\nDi musim panas, di pertemuan melihat teratai, puisi doggerel yang disusun santai itu mengejutkan perhatian Permaisuri Dowager, yang meraih juara pertama. Mata Putri Ketiga yang berbakat itu dalam: \"Puisi mengekspresikan ambisi; Putri Keempat benar-benar memiliki ambisi besar.\" ”\n\nSaya terdiam dan terdiam.\n\nPada musim gugur, saat mengintai di peternakan, ia secara tidak sengaja masuk ke perkebunan tempat Grand General menyimpan pasukan pribadi, mendapatkan kredit pertama selama operasi penindasan. Putri kedua, yang kreditnya dicuri, mengatupkan gigi: \"Berita pangeran keempat benar-benar dikenal!\" ”\n\nSaya terdiam dan terdiam.\n\nMusim dingin, dingin sekali, hanya orang bodoh yang akan keluar! Aku meringkuk di rumah pangeran, menyeduh teh di dekat kompor, merasa sangat nyaman, tapi kemudian putri tertua justru membawa pulang tumpukan buku catatan gelap yang dicetak dengan segel pribadiku dari Jiangnan!\n\nAku! Tolong lepaskan aku! Aku benar-benar tidak tertarik pada tahta!\n\nTapi tidak ada yang mempercayainya.\n\nPutri Kelima: \"Saudari memberiku kue, dan aku percaya padamu.\" ”\n\nKakak Ketiga: \"Kakak Keempat meminta aku menciumnya, dan aku percaya padamu.\" ”\n\nKakak Kedua: \"Kalau kamu ikut aku menunggang kuda, aku akan percaya padamu.\" ”\n\nKakak Sulung: \"A Yue bilang dia menyukaiku, jadi aku percaya padamu.\" ”\n\nI ...... Sekelompok penjahat! Aku tidak mau bermain denganmu lagi!\n\nPanduan membaca:\n\n(1) Orang ketiga dalam teks utama\n\n(2) Bagian bawah utama, dan beberapa semes sudah mencapai kasih sayang maksimal di awal\n\nTag isi: Cerita Manis, Pertumbuhan, Heartthrob, Matriark\n\nTokoh utama: Lin Yue, saudara perempuan dan saudara perempuan\n\nRingkasan: Tapi tidak ada yang percaya\n\nTema: Melindungi orang yang dicintai", "13_b/bkfzJ"], ["Burung dalam sangkar", "Seorang tahanan dalam sangkar", "Mu Yin Zhi", 1, "17.121.45", "260908", 975, 91, "Artikel ini dibagi menjadi dua bagian utama: Arc Kehidupan Saat Ini dan Arc Masa Lalu.\n\n***\n\nVersi Sinopsis karya Lin Sha:\n\nLin Sha tidak pernah membayangkan bahwa misi setingkat SSS itu hanyalah penipuan yang diatur sendiri oleh organisasi, hanya untuk menjual pembangkangan itu kepada iblis itu dan mendapatkan hadiah besar.\n\nDi sarang iblis itu, dia menderita siksaan tanpa akhir dan tidak menemukan kesempatan untuk melarikan diri. Setelah dipenjara selama tiga tahun, hatinya akhirnya berubah menjadi abu, dan ia meninggal bersama Stiles.\n\nSecara tak terduga, dengan kematian ini, ia bertransmigrasi dan menjadi wanita muda ketiga dari keluarga Yin di Kota Yong'an, Benua Yichen.\n\nLalu, dia melihat iblis yang sekali lagi dia miliki.\n\n***\n\nVersi Sinopis White Sorrow:\n\nAku pernah mengurungmu di ruang bawah tanah selama sebulan saat kamu berumur sepuluh tahun.\n\nAku pernah membelimu saat berusia sembilan belas tahun dengan harga yang sangat besar dan menghargaimu di sisiku selama tiga tahun.\n\nPertama kali, kamu diselamatkan oleh seseorang bernama Naran.\n\nKedua kalinya, kamu memilih mati bersamaku.\n\nTapi takdir begitu ajaib, seperti labirin tanpa jalan keluar. Setelah semua liku-liku, kami bertemu lagi di Benua Yichen.\n\nDan kali ini, kamu tidak punya tempat untuk melarikan diri.\n\n***\n\nGaris waktu ini sebelum \"Mari Hancurkan Masa Kecil Bersama,\" menampilkan yandere, ruangan hitam kecil, dan drama penjara. Selamat datang untuk menyelam~\n\nTag isi: Ruang Fantasi, Sihir, Kehidupan Masa Lalu dan Masa Kini\n\nTokoh utama: Lin Sha, Bai Shang; Pendukung Tokh: Naran, Baishuang, Gu An, He Yi; Lainnya: Gelap, Monopoli, Penjara\n\nRingkasan: Kali ini, kamu tidak punya tempat untuk lari.\n\nTema: Kecelakaan yang disebabkan oleh menjadi target yandere.", "08_b/bkeVr"], ["Setelah terlahir kembali, karakter pendukung wanita hanya menyayangi sang pahlawan wanita", "Setelah kelahiran kembali, karakter pendukung perempuan lebih memilih tokoh utama perempuan", "Xiao Hai Bao Zai", 1, "17.121.32", "260907", 2651, 55, "Terlahir kembali sebagai karakter pendukung jahat, dia tiba-tiba mengungkap kebenaran tentang kehidupan masa lalunya: seumur hidup penuh persaingan, terobsesi dengan pernikahan, merencanakan melawan orang lain, terlupakan oleh semua orang setelah kematian, hanya pahlawan wanita yang selama ini dia abaikan dan sengaja membuatnya sulit untuk dihargai sepanjang hidupnya. Tokoh utama pria, yang acuh tak acuh dalam pernikahan, selalu didorong semata-mata oleh kekayaan dan kekuasaan keluarga, dan akhirnya mengakhiri dia dengan tangannya sendiri.\n\nSetelah kelahiran kembali, karakter wanita pendukung melepaskan obsesi dan permusuhannya terhadap pemeran utama pria, menjadi keras di luar tapi berhati lembut, keras kepala dan obsesif memanjakannya; Pemeran utama wanita telah mengalami bertahun-tahun rasa suka rahasia dan tidak pernah berubah. Keduanya memulai kisah penebusan cinta bersama yang paling utama tentang \"karakter pendukung wanita tsundere yang terlahir kembali yang melindunginya secara sepihak saja, sementara tokoh wanita yang lembut diam-diam jatuh cinta padanya.\"\n\nTag isi: Urban, Keluarga Kaya, Kelahiran Kembali, Peran Pendukung, Cerita Manis, Anjing Setia\n\nTokoh utama: Su Wan, Shen Shiyuan ┃ Tokoh pendukung: ┃ Lainnya:\n\nRingkasan: Romansa manis antara pemeran pendukung wanita dan pemeran utama wanita\n\nTema: Novel roman manis", "07_b/bkeUV"], ["Gadis yang tidak akan layu", "Seorang gadis yang tak pernah layu", "Jiang Jian Yu Luo", 0, "17.121", "260820", 140, 51, "Gadis Homebody yang Bangga di Fajar X. Bersedia Menjadi Pelayan, Qin Feiwan\n\nNarsisis santai harian dan berbagai masalah perempuan\n\nTiba-tiba sekarat karena begadang larut, dia membuka matanya lagi dan hidup. Bergerak di lingkungan yang asing, sebuah wajah yang mirip dengannya tiba-tiba muncul. Pilihan satu: lari, pilih dua: lari, pilih tiga. Pegang wajahnya dan tarik dia pergi, lalu minta, \"Kembalikan wajahku!\" ”\n\nSatu-satunya perbedaan adalah bulunya merah muda, dan dia mengulurkan tangan, \"Kau adalah tuanku.\" ”\n\nQin Feiwan: \"Minumlah dengan baik, Tuan, aku akan coba milikmu.\" ”\n\nSangyu melindungi air di tangannya dan berkata, \"Semua rasanya sama.\" ”\n\nQin Feiwan: \"Tapi menurutku rasanya punya kamu sedikit lebih enak.\" ”\n\nSang Yu: \"Pergi sana!\" ”\n\nVersi lain adalah sesuatu yang pernah dia bayangkan sebelumnya, dengan tujuan membantunya keluar dari kesulitannya.\n\nTag isi: Cerita Manis, Pertumbuhan, Kehidupan Sehari-hari, Potret Ensemble\n\nTokoh utama: Sangyu, Qin Feiwan ┃ Tokoh pendukung: Jiang Maimai, Ye Chun ┃ Lainnya:\n\nRingkasan: Bagaimana mungkin seorang gadis cantik punya kekhawatiran?\n\nTema: Memiliki segalanya, dan menemukan diriku kembali, semuanya luar biasa dan tak terlukiskan", "20_b/bkeHe"], ["Saya mendapat pacar setelah mengalami rumah hantu", "Setelah mengalami rumah hantu, dia mendapat pacar", "Fan San Wan", 0, "17.121", "260618", 1450, 12, "Yao Wei adalah seorang ateis.\n\nSampai akhirnya dia terpojok dan menjadi pengikut rumah hantu.\n\nPemilik rumah yang telah meninggal itu secara pribadi memberitahunya—\n\nMemang ada hantu di dunia ini.\n\nDan hantu yang benar-benar menginginkan tubuhnya.\n\nTag isi: Cerita Manis Ringan\n\nPerspektif Tokoh utama: Dia berinteraksi dengan Tokoh utama\n\nLainnya: Karya untuk latihan menulis\n\nRingkasan:1\n\nTema: Ah", "18_b/bkejQ"], ["Cuacanya agak manis", 0, "Song Xu Yan", 0, "17.121", "260429", 2215, 29, "Cerita [1]\n\nAkhir-akhir ini, Ji Yao merasa ada yang tidak beres dengan bosnya.\n\nMatanya aneh, kontak fisiknya berlebihan, bahkan nada suaranya pun jadi aneh!\n\n\"Ji Yao, ingat untuk mencariku sore ini.\" Ada sedikit antisipasi dalam nada suaranya.\n\nApakah ini masih bosnya?\n\nTepat waktu di sore hari, dia pergi ke kantor bosnya.\n\n\"Ji Yao, mau coba?\"\n\nHmm, pasti dia gila.\n\nTangkapan layar Sinopsis pada pukul 21:19 tanggal 14 Mei 2025.\n\nTag isi: Urban, Cerita Manis, Intrik, Novel Episodik\n\nTokoh utama: Ji Yao, Pei Shuran; Pendukung Tokh: Liang Xucheng, Hu Yu, He Jing, Ji Ci\n\nRingkasan: Prakiraan cuaca agak manis\n\nTema: Hadapi kesulitanmu secara langsung dan maju dengan berani.", "29_b/bkdGc"], ["Mantan pacarku adalah raja zombie", "Mantan pacarnya adalah Raja Zombie", "Kun Kun Kun", 1, "17.13.121.53", "260315", 2840, 74, "[Pai Manis dengan Sentuhan Kiamat]\n\nLu Yu menyadari ada yang salah setelah Ye Qianli terbentur kepalanya.\n\nWanita itu tampaknya benar-benar melupakan momen sepuluh tahun mereka berkenalan, menatapnya seolah dia orang asing.\n\nDia mencoba berbagai cara tapi tidak bisa menyelamatkan hubungan yang tiba-tiba rusak ini.\n\n\"Jangan bertemu lagi.\"\n\nYe Qianli dengan dingin mengucapkan kalimat dan mengemas barang-barangnya untuk pergi.\n\nSebulan kemudian, wabah virus zombie menjerumuskan dunia ke dalam kekacauan.\n\nKetika Lu Yu melihat Ye Qianli di TV, dia adalah zombie mutan pertama yang muncul.\n\n\"Mutasi tidak diketahui, risiko sangat tinggi. Semua warga disarankan untuk mengambil tindakan pencegahan......\"\n\nDia tidak tahan lagi dan langsung menuju pinggiran tempat Ye Qianli berada.\n\nApapun yang terjadi, dia ingin bertemu dengannya lagi.\n\nSetelah melangkah keluar, dia tiba-tiba mendapati area tempat dia berada damai, benar-benar berbeda dari apa yang seharusnya terjadi pada kiamat.\n\nKurang dari seratus meter jauhnya, dia melihat seorang wanita menjaga pagar.\n\nKecuali pakaian yang agak usang, mereka tidak berbeda dari saat mereka berpisah.\n\n\"Tinggal di sini itu dimakan zombie?\" Ye Qianli masih berbicara dingin.\n\nMata Lu Yu memerah saat dia bergegas memeluknya.\n\n\"Mm, aku ingin kamu memakanku.\"\n\n1v1, double C, HE\n\n[Kemungkinan Jebakan]:\n\n1. Bagian atas tidak memiliki mulut di awal (karena suatu alasan), jadi nanti, dia akan mengejar istrinya dan menjadi krematorium;\n\n2. Semua alur cerita dalam cerita ini untuk romansa manis, termasuk melawan monster dan naik level. Jangan berharap bertahan hidup dan pengembangan infrastruktur yang serius;\n\n3. Bottom akan punya anak nanti, tapi anak ini bukan manusia (untuk menghindari spoiler, berhenti di sini)\n\nPembaruan harian, diperbarui pada pukul 11:00\n\nTag isi: Cinta yang Penuh Setia, Rekonsiliasi, Kiamat, Kisah Manis, Drama Serius\n\nKata kunci: Tokoh utama: Lu Yu, Ye Qianli\n\nRingkasan: Kue kecil manis yang berdamai setelah cermin pecah\n\nTema: Jangan menyerah bahkan dalam situasi putus asa", "15_b/bkdiX"], ["Tanyakan tentang politik", "dan menanyakan tentang tata kelola", "Hu Chu", 0, "17.121", "260312", 3019, 358, "\"Direktur He, bolehkah saya tahu apa maksud petugas dengan 'menyampaikan poin'?\"\n\n\"Saya ...... kurangnya keseragaman dalam standar petugas akar rumput.\"\n\n\"Ya, dan di antara standar layanan yang jelas tidak konsisten, satu-satunya perbedaan adalah kata 'marking points.' Publik sangat ingin tahu apa arti 'mendirikan titik'. Silakan jelaskan. ”\n\nDalam acara \"Wen Zheng,\" Wen Huaxi menghadapi seorang kepala biro yang telah aktif dalam politik selama dua puluh tahun, membuat wajahnya memerah dan wajahnya berkedut.\n\nDirektur mengakui bahwa \"penyerahan itu diduga suap,\" dan walikota segera bergabung dengan inspeksi disipliner untuk mengajukan penyelidikan.\n\nEpisode ini, \"Apa arti 'mengatur kesepakatan', tidak hanya menjadi yang teratas dalam daftar tren, tetapi juga menyebar di internet berkat sikap agresif pembawa acara dan akuntabilitas berani dari para pejabat.\"\n\nSebagai program inovatif yang berfokus pada isu mata pencaharian, program ini disiarkan langsung untuk menginterogasi pejabat tinggi departemen tingkat kota dan distrik, dan pendirinya adalah Wen Huaxi, yang agresif dan agresif di lokasi.\n\nCita-cita mulia Wen Huaxi adalah berbicara demi mata pencaharian rakyat dan bertekad menjadi reporter politik dan hukum.\n\nSejak tahun pertama, ia berpartisipasi dalam proyek reporter rahasia, dari trainee hingga reporter undercover, meliput berbagai isu mata pencaharian.\n\nDalam satu masalah mata pencaharian dan penyelidikan demi investigasi, dia menghadapi ancaman, intimidasi, bahkan kerusakan kekerasan. Mengantar teman-temannya berulang kali, dia sejenak bingung tentang apa yang sebenarnya dia kejar.\n\nSampai wanita itu, seperti kupu-kupu, berbisik tegas di telinganya, \"Yan Jin akan selalu berada di pihak yang sama dengan Wen Huaxi.\" ”\n\nJalannya menuju cita-cita tidak pernah sepi lagi.\n\nDia adalah seorang yang idealis dan taat beragama, serta pelayan setia di bawah sisi Yan Jin.\n\nTag isi: Inspiratif, Cerita Manis, Sejarah Alternatif Modern, Pertumbuhan, Drama Serius\n\nTokoh utama: Wen Huaxi, Yan Jin ┃ Tokoh pendukung: ┃ Lainnya: Reporter investigasi\n\nRingkasan: Kisah pertumbuhan reporter investigasi dan produser 'Wen Zheng'\n\nTema: Berjalan bersama rakyat, memohon untuk rakyat, mendedikasikan kaum muda pada dunia yang ideal.", "12_b/bkdge"], ["Aku terlahir kembali di tahun ketika saudara perempuanku menjemputku dan membawaku pulang", "Terlahir kembali di tahun ketika saudara perempuanku menjemputku dan membawaku pulang", "Sui Shui", 1, "17.89.121", "260308", 2053, 66, "Seorang kakak perempuan yang dewasa, intelektual, dan tajam× sangat cantik dan rapuh, suka memerankan adik perempuan\n\n· Selisih usia lima tahun\n\n· Kakak perempuan adalah fanatik yang sangat penyayang, dan adik perempuannya hanya berperilaku baik di depannya~\n\n1.\n\nKetika Tong Nuo berusia lima tahun, kedua orang tuanya meninggal dalam kecelakaan mobil. Paman dan bibinya mengambil uang kompensasi, tetapi untungnya, nenek tetangga merasa kasihan dan membiarkannya tinggal bersamanya.\n\nNamun masa-masa indah itu tidak bertahan lama. Saat berusia dua belas tahun, neneknya mengalami pendarahan otak mendadak dan tidak bisa diselamatkan. Sejak saat itu, ia kembali sendirian.\n\nPada usia empat belas tahun, Tong Nuo hidup dan penuh kemudaan, dan banyak gadis yang cemburu padanya.\n\nHari itu, angin bertiup dan hujan turun. Setelah selesai shift, sudah sangat larut. Di persimpangan sekolah, dia diseret ke gang sebelah oleh orang-orang yang dibawa oleh Yang Fangyu.\n\nYang Fangyu langsung menamparnya, membuat Tong Nuo kehilangan keseimbangan dan jatuh ke tanah.\n\n\"Terus tajam tajam!\" Yang Fangyu menarik rambutnya tiba-tiba, membuat kulit kepalanya sakit. \"Hari ini adalah saat kamu membantu itu membuat laporan pengaduan, kan?\" ”\n\n\"Pah, karena kamu tidak menghentikan bajingan kecil itu hari ini, maka kamu harus menanggung pukulan untuknya.\"\n\nWajah Tong Nuo bengkak dan bengkak karena dipukuli, dan banyak rambutnya tercabut. Tas punggungnya sudah lama diinjak-injak oleh kelompok itu.\n\nDia tidak mengerti mengapa dia diperlakukan seperti itu karena dia hanya melakukan hal yang benar.\n\nTepat saat pengikut Yang Fangyu hendak mengeluarkan ponselnya untuk merekam keadaan Tong Nuo yang menyedihkan, suara dingin terdengar dari belakang: \"Hei, percayalah, kalian semua bodoh......\n\nYang Fangyu menoleh melihat orang-orang yang mendekat dari pintu gang.\n\nItu adalah pertama kalinya Tong Nuo bertemu Ke Tanyan. Selama lima tahun berikutnya, dia melindunginya sepenuhnya. Kemudian, saat dia masuk universitas, Ke Tanyan mengatakan dia takut identitasnya akan memengaruhi kehidupan baru Tong Nuo, jadi dia memutuskan kontak dan melarangnya menghubunginya.\n\nTong Nuo tahu Ke Tanyan selalu ada di sisinya, tapi dia memang tidak ingin keluar untuk menemuinya.\n\nKemudian, Ke Tanyan berlumuran darah dan terjatuh di salju pada Hari Tahun Baru, tersenyum sambil menghapus air mata di wajahnya......\n\n\"Saat kamu bertemu seseorang yang lebih baik di masa depan, aku akan melindungimu sepenuhnya. Saudariku pergi duluan...... Jangan menangis untuk Nuonuo......\n\nTong Nuo hanya mengingat sirene di pikirannya hari itu, yang terus-menerus membengkak dan menusuknya.\n\nDia memeluk Ke Tanyan sendirian dan menangis sekuat hati di ladang salju yang berlumuran darah.\n\nKe Tanyan dulu bilang mereka tidak akan saling menghubungi atau bertemu.\n\nSekarang semuanya menjadi nyata.\n\nKe Tanyan meninggal pada tahun ketika Tong Nuo bisa melindungi dirinya dan menjalani kehidupan baru yang indah.\n\nHari itu, Tong Nuo memegang Ke Tanyan yang semakin dingin dan menemaninya menyaksikan salju terbesar tahun itu, memenuhi harapan ulang tahunnya saat berusia dua puluh lima tahun.\n\n2.\n\nSaat dia terbangun lagi, itu malam saat Ke Tanyan membawanya pulang.\n\nKejutan menemukannya sudah sangat larut sehingga Tong Nuo tidak peduli seberapa larut itu. Dia buru-buru ke kamar Ke Tanyan, memeluknya, dan menangis pahit.\n\n\"Saudari, saudari......\"\n\nKe Tanyan terbangun oleh air mata Tong Nuo yang membara. Mengira dia takut tidur sendirian, dia duduk, menghapus air matanya, dan membiarkannya tidur bersamanya.\n\nMalam itu, Tong Nuo membenamkan diri dalam pelukan Ke Tanyan, memeluk adiknya erat, takut itu hanya mimpi—saat dia bangun, dia akan kehilangan segalanya.\n\nTag isi: Zaman Takdir, Urban, Kelahiran Kembali, Cerita Manis, Potongan Kehidupan, HE\n\nTokoh utama: Tong Nuo, Ke Tanyan; Pendukung Tokh: Liu Xiaoyao, Quan Er, Xiao Xiaowu, Wan Xuan; Lainnya: Bunga lily yang mekar, hari-hari musim dingin di mana kenangan terus berlanjut\n\nRingkasan: Salju turun, saudari, kapan kamu pulang?\n\nTema: Jangan menyerah, apa pun mungkin terjadi", "08_b/bkdbX"], ["Istri daring saya telah berubah menjadi dewa jahat", "Istri yang online telah berubah menjadi dewa jahat", "LSiXXiY", 1, "17.121.45", "260308", 2417, 85, "Wen Ying mendapat kesempatan untuk menjadi beta game \"Magic Continent,\" tetapi dia mengalami bug bahkan sebelum masuk ke dalam game!\n\nUlasan buruk! Keluh! Dia ingin menuntut perusahaan sampah itu sampai hampir bangkrut—pikiran itu baru saja terlintas sebelum dia melihat NPC dengan kecantikan yang melampaui batas manusia.\n\nBug apa? Ini mekanik permainannya. Banyak fitur game yang memukau, apa gunanya? Anggap saja itu nyata! NPC lain di kota tampaknya tidak terlalu pintar, lalu kenapa? Istrinya cukup pintar!\n\nYa, hanya dengan satu tatapan, Wen Ying tahu itu adalah istri yang ditakdirkan.\n\nKasih sayang? Aku ■■ benar-benar bersemangat!\n\n……\n\nDia ingin menjadi NPC yang memenuhi syarat, memenuhi kebutuhan \"pemain\" yang secara tidak sengaja masuk ke dalam permainan.\n\nHari demi hari, ketika niat baik virtual terkumpul dari sudut pandang pemain hingga ke tingkat maksimum—\n\nDia menerima lamaran pernikahan dari manusia yang lemah dan memiliki istri manusia yang sangat cantik.\n\nDia belajar bagaimana memainkan peran sebagai kekasih sempurna, meskipun istri kecilnya tampak kurang kompeten dalam hal ini.\n\nIni tidak baik. Lautan pengetahuan menunjukkan: pasangan tidak boleh hidup terpisah dalam waktu lama, dan komunikasi yang lebih dalam secara tepat waktu harus mendorong hubungan.\n\nNamun saat malam tiba, istri kecilnya hanya menjadi cangkang kosong, kadang-kadang menghilang selama beberapa hari berturut-turut. Bagaimana dengan pertukaran yang mendalam? Maka bahkan lebih tidak terasa begitu.\n\nMeskipun istri muda pada dasarnya adalah manusia dari dunia lain, karena dia sudah menikah, dia secara alami harus menjadi pasangan yang memenuhi syarat. Jelas, istrinya butuh sedikit instruksi lembut.\n\n……\n\nDi dunia luar, kabut hitam yang tak terlukiskan memperlihatkan taringnya, menggigit sebagian besar energi dunia kecil itu. Saat makan hidangan penutup berburu hari ini, ia tiba-tiba merasakan hasrat egois muncul pada klonnya yang tinggal di benua itu.\n\n[Terkontaminasi? 】\n\nApakah benar-benar ada keberadaan yang mampu mencemari-Nya?\n\n……\n\n[Catatan]\n\n1. Seluruh cerita berlangsung dalam dimensi virtual dan dunia virtual, tanpa keterhubungan dengan dunia nyata! Mungkin ada bug; perbaiki sesuai kebutuhan. (Jika Anda memiliki draft yang tertunda, mereka akan diperbarui secara rutin sebelum pukul 8 malam; jika tidak, mereka akan memperbarui setelah selesai dan kemungkinan besar akan diperbarui di malam hari.)\n\n2. HE, cerita manis, dan eksperimen aliran emosi. Cobalah untuk singkat (dibandingkan dengan karya-karya sebelumnya).\n\n3. Jangan berdebat di bawah artikel; tetap tenang dan nikmati membaca dengan bahagia. Jika Anda mengalami serangan pribadi, Anda dapat mengajukan keluhan; kritik bersama dilarang. [Tidak ingin pembaca berdebat, bukan berarti kamu bisa mengutuk penulisnya]\n\n4. Tidak perlu memberi tahu saya secara khusus jika Anda meninggalkan postingan; silakan lakukan sesuka hati. Jika tidak sesuai seleramu, segera putuskan kerugianmu. Ini memang gaya yang selalu ada; jika Anda tidak tahan, jangan memaksakan diri. [Dengan sopan menolak saran menulis dan menyinggung] [Jika kamu membaca teks plagiarisme, jangan datang membimbingku, terima kasih]\n\n5. Jangan heran jika Anda merasa tulisanmu sampah; ini adalah tingkat penulisnya. Jika Anda merasa sebuah bab ditulis dengan baik, jangan terkejut; jumlah kali Anda bisa tampil di atas level Anda terbatas.\n\n6. Jika Anda tidak suka mengedit atau merevisi tulisan Anda, Anda tidak bisa menulis apa pun tanpa inspirasi atau semangat.\n\n7. Untuk saat ini tidak ada spoiler; jika ada masa depan, saya akan fokus menulis di Bab 1.\n\n8. Klik kolom untuk melihat karya lain yang telah selesai dari penulis.\n\nTag isi: Fantasi Angkasa, Benua Dunia Lain, Cerita Manis, Cerita Feel-Good, Hologram, HE\n\nTokoh utama: Wen Ying 【??? ] (Tan Qingqiu)\n\nLainnya: Dunia ganda / Dewa jahat x manusia / Permainan holografik / Dunia nyata\n\nRingkasan: Bagaimana istri takdirku bisa menjadi dewa jahat!\n\nTema: Cintai hidup, rangkul kebebasan.", "08_b/bkdbS"], ["[Pembunuh Iblis: fanfiksi Kimetsu no Yaiba] Muzan: Kamu adalah hantu yang sebenarnya", "[Fanfiksi Pembasmi Iblis] Muzan: Kamu adalah oni yang sebenarnya", "Jun Wan1111", 1, "17.121", "260301", 867, 99, "Di mana lucunya? Di mana yang menarik? Untuk apa kamu mengambil nyawa?\n\nWuzan: Aku harta karun, saudari, aku harta karun.\n\nMuzan Kibutsuji tidak pernah menyangka versi perempuan Tsugikunichi akan muncul seratus tahun kemudian. Ini benar-benar tidak masuk akal.\n\nHari itu, dia teringat ketakutan akan dipotong-potong oleh Tsugikuni Yoriichi\n\nDi Korps Pembasmi Iblis.... Itu matahari\n\nPemeran utama wanita asli, CP Butterfly Shinobu, cerita memuaskan\n\nSetelah membaca karya spontan Infinite City, memotong kaki sendiri, dengan tulisan pemula, jika kamu tidak suka belokan kiri, jangan bilang padaku.\n\nAkhir bahagia yang epik, timeline kacau (saya sudah berusaha menyesuaikan diri), kekuatan tempur runtuh, pemeran utama wanita sudah sangat paham gamenya, lahir dengan set tiga bagian, kadang itu mungkin sedikit persiapan karena saya bodoh.\n\nTag isi: Cerita manis, cerita yang membuat hati bahagia, Pembasmi Iblis, ringan, menyembuhkan, konyol\n\nTokoh utama: Mio Kamihi, Shinobu Butterfly; Lainnya: Butterfly Ninja, Demon Slayer, Dua Pemeran Wanita, Yuri Feel Good\n\nRingkasan: Saya akan mengakhiri tragedi ribuan tahun\n\nTema: Akhir bahagia yang bahagia", "01_b/bkcT8"], ["Jaga detak jantungmu sendiri", "Sendirian, aku menjaga hatiku dan bergerak", "Bai La Lu", 1, "17.51.121", "260219", 3478, 97, "Secara kebetulan, Jiang Zi mulai bekerja di SMA Internasional Beixu.\n\nAda rekan baru yang sangat menarik perhatian. Mengesampingkan wajahnya yang membawa bencana bagi bangsa, dia berpakaian setiap hari seperti merak dengan ekor terbuka, dan angin harum yang dibawanya saat berjalan membuat orang tanpa sadar mencium bau itu.\n\nKepribadiannya juga sangat antusias.\n\nJiang Zi, yang cemas secara sosial dan buta wajah, juga tersentuh oleh hasratnya, dan mereka berdua perlahan menjadi teman dekat.\n\nHingga suatu malam, Jiang Zi diserang mabuk dan nafsunya. Hasrat mengaburkan pikirannya.\n\nKeesokan harinya, menghadapi tatapan konfrontatif Meng Yihuai, Jiang Zi pura-pura tenang: \"Sekarang, ciuman antara teman baik seharusnya bukan masalah besar, kan?\" ”\n\nMeng Yihuai tersenyum tipis: \"Kalau begitu malam ini, haruskah aku pulang sendiri?\" ”\n\n….\n\n….\n\nMeng Yihuai: \"Mengesampingkan wajahku, apa lagi yang kamu suka dariku?\" ”\n\nJiang Zi: \"Tidak bisa melepaskan.\" ”\n\n- Saat kita bertemu untuk ketiga kalinya, kamu akhirnya ingat aku.\n\n- Seme indah & uke keren\n\nPengaturan telah diubah\n\nTag isi: Cinta yang Disediakan, Kisah Manis\n\nTokoh utama: Jiang Zi, Meng Yihuai; Lainnya: Tipe penangkapan ikan dengan strategi\n\nRingkasan: Detak jantung yang singkat, hanya aku yang memegangnya\n\nTema: Cintai keindahan hidup", "19_b/bkcMD"], ["Buat strategi dengannya untuk bertahan hidup [Antarbintang]", "Mencoba berbagai trik untuk memenangkan hatinya [Interstellar]", "Miao Bu Li", 0, "17.121.70", "260215", 3201, 24, "Setelah terbangun dari koma, Yi Peihan dipenjara di Penjara Wanita Federal β Star yang terkenal dengan tuduhan termasuk menyerang dan memutilasi banyak wanita Omega, menyelundupkan senjata bertenaga foto yang dilarang, dan perdagangan organ manusia pasar gelap.\n\nSebagai beta di bawah rantai makanan, setelah banyak perjuangan dan keputusasaan yang gagal, dia memutuskan menjadi tipe orang yang dulu dia pandang rendah, mengandalkan penampilannya untuk menempel pada kakinya.\n\nDan orang yang ia targetkan dan pegang erat tak lain adalah tipe Alpha yang selalu ia malu untuk bergaul—politisi akar rumput yang baru saja \"dilapisi emas\" di penjara, Jaksa Han Rong.\n\nTalenta seperti Han Rong menguasai 80% sumber daya tingkat atas Federasi, menguasai semua arah utama, memanipulasi ekonomi mata pencaharian rakyat dan pengembangan otak mekanis yang cerdas, serta mengeksploitasi kelas bawah melalui lapisan eksploitasi, menutup atau mengendalikan semua jalur kemajuan kelas.\n\nYi Peihan asli adalah salah satu dari sedikit orang yang bangkit dari kelas bawah, seseorang yang bekerja keras untuk masuk ke majelis atas.\n\nSekarang, untuk bertahan hidup, dia menggunakan taktik keji tanpa henti untuk memamerkan penampilannya di depan Han Rong, sampai dia tidak peduli lagi dengan bunga \"dangkal\" dan berniat jahat ini, tetapi juga menunjukkan rasa jijik yang luar biasa.\n\nSetelah itu, Han Rong, didorong oleh prinsip kemanusiaan dan rasa keadilan dalam garis keturunannya, diam-diam turun tangan untuk melindungi Yi Peihan.\n\nHanrong: Penjara yang saya kelola tidak mengizinkan bahaya pribadi terhadap nyawa manusia. Penjahat ini tidak punya harga diri dan dengan sukarela jatuh ke dalam kehancuran. Menginvestasikan sumber daya dalam pengobatan psikologis guna mereformasi penjara ini sangatlah mendesak!\n\nYi Peihan: \"......\"\n\nSetiap kali kamu memohon padaku di masa depan:)\n\n■ Struktur fisiologis wanita normal\n\n■ Memotong daging kaki untuk menghasilkan gandum [Liangyuan 5 Street Stall Tingkat Sastra]\n\n■ Atribut fisik Alpha> Beta>Omega\n\n■ Teks lengkap: Latar dunia alternatif masa depan sepenuhnya disusun oleh imajinasi\n\n◆Kisah bertahan hidup berdurasi pendek hingga sedang◆ Akhir bahagia\n\nTag isi: Interstellar, cerita manis, sejarah masa depan alternatif, novel yang menghangatkan hati, ringan\n\nKata kunci: Tokoh utama: Yi Peihan, Hanrong; Tokoh pendukung: Kolom penulis mencakup karya yang sudah diterima sebelumnya maupun yang sudah selesai\n\nRingkasan: Yi Peihan mencoba berbagai cara untuk memenangkan hati Hanrong agar bisa bertahan\n\nTema: Tuhan membantu para penolong diri sendiri", "15_b/bkcK3"], ["[Sacred Condor] Mimpi dalam kehidupan mengambang", "[Kembalinya Para Pahlawan Condor] Hidup hanyalah mimpi yang singkat", "Bai Mu Huo Huo", 0, "17.121", "260208", 2297, 89, "Su Qingyun, seorang pekerja yang berjuang dan bekerja dari pukul delapan sampai sepuluh tahun, tiba-tiba meninggal dan secara tak terduga berpindah ke dunia The Return of the Condor Heroes.\n\nDengan naskah di tangan, dia menolak terlibat dalam masalah dunia bela diri, hanya ingin hidup santai dan bebas di Kuil Baiyun.\n\nTakdir memainkan trik kejam: sebuah insiden pemusnahan kuil memaksa empat guru dan murid terpisah selama bertahun-tahun.\n\nTanpa pilihan lain, Su Qingyun memulai perjalanan untuk menemukannya.\n\nInsiden demi kecelakaan, keberadaannya secara bertahap tumpang tindih dengan alur cerita Return of the Condor Heroes, namun keduanya berbeda.\n\nMungkin penyesalan dalam The Return of the Condor Heroes bisa ditebus di sini.\n\nIni pertama kali menulis, tolong jangan mengkritik jika kamu tidak menyukainya.\n\nKarena saya ingin mengubah tragedi Li Mochou dalam serial TV 'The Return of the Condor Heroes' yang saya tonton sejak kecil, saya mulai menulis ini.\n\nLi Mochou × Su Qingyun\n\nTag isi: Cinta yang Setia, Perjalanan Waktu, Cerita Manis\n\nTokoh utama: Li Mochou, Su Qingyun; Pendukung Tokh: Yao Yunqi, embun beku jernih\n\nRingkasan: Mengubah kisah tragis Li Mochou\n\nTema: Tentang cinta dan pertumbuhan", "08_b/bkcHK"], ["Malam tanpa tidur", "malam tanpa tidur", "Wei Er Zhu", 1, "17.26.51.121", "260203", 2234, 74, "Gaya Zhong Yunking yang ambigu dan emosional tak tersentuh telah lama menyebar di antara kenalan-kenalannya.\n\nTapi dengan penampilan dan bentuk tubuhnya, beberapa orang masih sembarangan menabraknya, membiarkannya mempermainkannya.\n\nNan Zhi tidak percaya pada tipu daya seperti ini.\n\nSelain itu, dia sudah mengenalnya bertahun-tahun lalu.\n\nMengandalkan koneksi ini, Nan Zhi dengan berani masuk ke ruang pribadi dan duduk di pangkuannya. \"Saudari, tolong cintai aku sekali saja.\" ”\n\nZhong Yunjing bisa melihat emosi di matanya—bukan memohon atau memerintah, tapi provokasi yang kuat.\n\nSeolah memberitahunya—\n\nLihat, meskipun kamu pernah hidup di antara banyak bunga, kamu harus mengorbankan dirimu untuk gadis yang belum mekar untukku ini.\n\n*Kekasih yang lebih tua dengan pesona dan seme x kekasih muda yang penuh gairah dan lugas uke\n\n*Kekasih yang lebih tua egois / kekasih muda tidak patuh\n\n*Karakter tidak sempurna / selisih usia 12 tahun\n\n*Kekasih yang lebih tua telah melakukan hubungan seksual (perempuan)\n\nTagisi: Urban, Cinta Gairah, Elit Industri, Cerita Manis, Memancing, Saudari Dewasa\n\nTokoh utama: Zhong Yunjing, Nan Zhi\n\nRingkasan: Seme dengan pasangan yang lebih tua yang menawan & kekasih muda yang penuh gairah dan lugas dengan pantat\n\nTema: Berjuang untuk kehidupan yang lebih baik", "03_b/bkcDp"], ["Patch cinta paruh baya GL", "Patch romansa paruh baya gl", "Ning Yuan", 1, "17.29.121", "190403", 49909, 534, "Menghadapi krisis paruh baya, Xu Youyuan memutuskan untuk melepaskan martabatnya dan merasakan kehidupan cinta demi menciptakan permainan kencan.\n\nTak terduga, janji temu itu berakhir dengan masalah besar.\n\nXu Youyuan: \"Jangan tanya, pengalaman seperti apa yang bisa kamu dapatkan saat kencan dengan hantu kecil?\" ”\n\nShi Yue: \"Butuh bantuan mengingat ulasan positif 300 kata yang kamu tulis sendiri?\" ”\n\nBerikut adalah ulasan dari pengguna anonim: \"Saya harus bilang, ini tak terlupakan, teknologinya luar biasa, keunggulannya menonjol, daya tahan baterai luar biasa, dan pengalaman penggunanya luar biasa.\" Diuji secara pribadi, rating lima bintang......\"\n\nXu Youyuan: ......\n\nTag isi: Romansa urban, pasangan cinta-benci, permainan dan permainan online, cerita manis\n\nKata kunci: Tokoh utama: Xu Youyuan Shiyue ┃ Tokoh pendukung: ┃ Lainnya:", "hvdX"]];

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
const GS: number[] = [6, 6, 6, 6, 6, 6, 6, 5, 6, 6, 6, 3, 6, 5, 6, 6, 6];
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
