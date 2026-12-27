import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Dunia lain";
const SUMMARY = "Rak tag Dunia lain katalog novel GL 52shuku: 34 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Dunia lain";
const SUB = "34 novel · tag Dunia lain · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":true},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Halo, Yang Mulia Ratu","你好，王女殿下","温以若",1,"138.68","251226",2606,117,"Winona melakukan perjalanan melintasi waktu dan datang ke Flower Star tiga ribu tahun yang lalu, dan menjadi putri raja di sini.\nKabar baik: Dia adalah satu-satunya pewaris kerajaan.\nBerita buruknya: Dia tidak berpendidikan, menyukai keindahan, dan tidak disukai oleh raja.\nApalagi para ksatria yang diutus raja akan diantar kembali ke istana malam ini.\nWinona, yang bersiap untuk berkeliling: Bagaimana ini bisa terjadi!\nUntungnya, garis keturunan bangsawan memiliki kemampuan unik. Winona tidak hanya lolos dari pengepungan para ksatria, tapi dia juga membawa pergi penyanyi cilik yang berperilaku baik.\nSetelah melarikan diri, dia datang ke Kabupaten Yueguang yang terpencil dan menjadi orang yang tidak dikenal di mata orang-orang.\nWinona: Tidak ada tempat untuk bermain!","26_b/bkckn"],["Tinggal di hutan belantara dan dirayu oleh putri duyung","流落荒野被人鱼求偶","章鱼好运饺",0,"135.123.68","251125",3341,107,"Xia Xingwan adalah putri duyung.\nXie Wangmian adalah manusia.\nXie Wangmian tertidur di pesawat. Ketika dia bangun, dia menemukan bahwa seluruh kabin kosong. Saat dia melihat ke atas, dia bisa langsung melihat langit biru dan awan putih. Tetapi ketika dia melihat jamur raksasa setinggi lutut itu, dia merasa bahwa dia mungkin telah mati dan melakukan perjalanan melintasi waktu, jadi dia tidak ada di bumi.\nPada hari kedua pengasingannya di dunia lain, dia pingsan oleh makhluk aneh. Ketika dia bangun lagi, dia menemukan seorang wanita duduk di sebelahnya sambil memutar-mutar jarinya.\nWanita itu memiliki rambut panjang berwarna merah tua, mata hijau, dan ekor ikan semerah permata, melingkari betisnya, yang dingin dan licin.\nXie Wangmian: Haha, saya tahu saya gila, halusinasi, semua halusinasi","25_b/bkbKQ"],["Setelah tinggal di pulau terpencil dan dijemput oleh putri duyung,","流落荒岛被美人鱼捡回家后","天在水",1,"77.167.18.135.68","250924",3953,186,"[Manusia x Putri Duyung, saling serang, he]\nCinta memiliki ribuan bentuk seperti air. Anda mungkin tidak dapat menyentuhnya, tetapi ia akan mengelilingi Anda dengan lembut - film \"The Shape of Water\"\n1]\nDalam kecelakaan kapal, Yunxi tenggelam ke dasar laut bersama kapalnya.\nSesaat sebelum dia kehilangan kesadaran, sebuah bibir lembut menyentuhnya.\nKetika dia bangun lagi, dia sedang berendam di kolam yang gelap dengan seorang wanita berbaring di sampingnya.\nWanita itu telanjang bulat, dengan rambut panjang bergelombang seperti rumput laut tebal. Fitur wajahnya cerah dan eksotis, tetapi dia memiliki ekor ikan berwarna biru muda.\nPutri duyung mengayunkan ekornya yang lembut, melingkari tubuh Yun Xi seperti ular, mengendus tubuhnya dan menandai aromanya.","24_b/bkaV7"],["Berpakaian sebagai murid tokoh tumbal penjahat","穿为大反派的炮灰徒弟","大咸猫",1,"132.168.150.115.68.139","250408",3736,233,"Mu Qingran adalah satu-satunya dua penyihir hebat yang telah membangkitkan semangat pendamping teratas dan mencapai level sembilan puluh lima.\nPenampilannya tak tertandingi di seluruh benua, bakatnya luar biasa, dan metode kejamnya menakutkan seluruh benua. Dia adalah penjahat utama.\nMin Qin baru saja selesai membaca buku itu dan memakainya, menjadi magang umpan meriam dari penjahat Mu Qingran, yang memiliki nama yang sama dengannya.\nMagang umpan meriam ini mengagumi tuannya, membunuh orang, menyakiti orang lain, dan melakukan segala macam hal buruk untuk Mu Qingran, dan berubah menjadi tikus jalanan yang diteriakkan semua orang untuk dikalahkan. Sayangnya, dia masih belum bisa mencintainya, dan dia hanyalah alat untuk digunakan.","08_b/bjYzt"],["Pegang vampirku erat-erat","抱紧我的吸血鬼","宴歌行",1,"122.68","250112",1449,111,"1: Yu Wanwan secara tidak sengaja jatuh ke dalam kastil vampir, tetapi wanita vampir di kastil tersebut tampak berbeda dari yang dia bayangkan. Kupikir aku akan dimakan, tapi pada akhirnya aku hanya tinggal menjadi istri seorang wanita vampir.\nKedua: Hati telah membeku selama hampir tiga ratus tahun. Ye Feiyan tidak pernah berpikir bahwa yang akan melelehkannya adalah kelinci kecil yang tampak lezat.\nSaat mereka pertama kali bertemu, Ye Feiyan mencubit dagu Yu Wanwan dan berkata, \"Kelinci kecil, kamu membuat tunanganku marah, haruskah kamu memberi kompensasi padaku?\"\nKelinci kecil itu sangat ketakutan hingga gemetar, tetapi kemudian, Yu Wan Wan benar-benar memberikan kompensasi padanya.\nVampir Gelap × Kelinci Kecil yang Lucu\ndia Gao Tian\nSatu kalimat: Biarkan aku mencobanya, oke?","12_b/bjXmO"],["Tentang fakta bahwa saya berasal dari suku kelinci tetapi menikah dengan alfa dari suku serigala","关于我是兔族却嫁给了狼族alpha这件事","之唐",1,"2.37.122.68.50","241120",2742,338,"Legenda mengatakan bahwa kaisar serigala memiliki karakter yang buruk dan sangat tegas. Feromon terbaiknya menekan semua alfa suku serigala. Xueying adalah putri kecil suku kelinci yang penurut. Perkembangan fisiknya tidak baik dan dia tidak dapat bertransformasi pada usia lima belas tahun. Dia hanya bisa keluar dalam wujud kelinci kecil. Dia sering dianggap sebagai anak kecil dalam satu digit oleh orang-orang yang tidak mengetahui kebenaran.\nSebelum pergi ke Klan Serigala, para tetua Klan Kelinci memberi tahu Xue Ying Qian dan Wan: Menjauhlah dari Kaisar Klan Serigala.\nXueying mengangguk patuh: Oke\nLalu di hari pertama saya pergi ke Klan Serigala, saya ditangkap oleh Di Ji","20_b/bjWel"],["Bertahan hidup bersama buaya setelah tinggal di hutan belantara","流落荒野后和鳄鱼一起求生","SNTIN",0,"135.70.68","241115",1607,103,"Jiang Yongzhuo awalnya hanya ingin berpartisipasi dalam tantangan alam liar asing untuk mendapatkan bonus, tetapi dia menghadapi badai besar yang jarang terjadi di tengah perjalanan. Kapalnya terkoyak, dan dia kehilangan kesadaran setelah hanyut selama dua hari.\nSaat dia terbangun kembali, ada seekor buaya raksasa berpenampilan aneh tergeletak di sampingnya. Dia belum makan selama dua hari, dan Jiang Yongzhuo pingsan lagi karena kegembiraan. Untungnya, dia diselamatkan oleh seorang gadis remaja. Pengetahuan yang tidak digunakan Jiang Yongzhuo dalam kompetisi hutan belantara semuanya digunakan di sini. Dia mengandalkan keterampilan bertahan hidup untuk membuat api, membuat perangkap, dan membangun tempat berlindung di pulau terpencil, dan secara bertahap meningkatkan kehidupannya.","15_b/bjVXY"],["Manajer toko pemalas menjemput putri kecil itu","咸鱼店长捡到小皇女后","随已安然",0,"42.123.68","240621",2375,169,"Sen Yuesha, yang melakukan perjalanan ke dunia lain, tiba-tiba menerima surat wasiat ketika dia sudah dewasa, mewarisi toko bunga dari kerabat jauh.\nKehidupan ikan asin yang santai dan nyaman sudah melambai padanya\nNamun pengunjung toko bunga menjadi semakin aneh.\nMereka semua mengidap penyakit chuunibyou yang serius dan kecanduan dengan peran yang mereka mainkan.\nAda seorang detektif senior yang mengaku sebagai agen kekaisaran, seorang wanita misterius yang mengaku sebagai organisasi keadilan, dan wakil pemimpin dan pengguna pisau profesional yang mengaku sebagai kekuatan jahat...\nMereka semua dengan hormat dan penuh kasih sayang memanggilnya manajer toko, dan memberinya beberapa hal aneh setiap kali setelah membayar barangnya.","21_b/bjUgq"],["Saya memiliki menara penyegel iblis GL","我有一座封妖塔GL","楼非白",0,"120.64.138.68.117","240409",2841,863,"Pada abad ke-22, game online holografik \"Dewa dan Setan Kuno\" menjadi populer di seluruh dunia. Chu, gadis berbakat yang menderita penyakit jantung bawaan sejak kecil, memimpin server nasional menuju kejuaraan dunia. Ketika dia mendapatkan artefak legendaris \"Menara Penyegel Setan Kuno\", dia tiba-tiba meninggal karena suatu penyakit.\nAkibatnya, begitu Anda menutup mata dan membukanya, seumur hidup akan berlalu...\nSebagai gambaran, dia melakukan perjalanan melintasi waktu.\nPoin kedua adalah, dia benar-benar ikut serta dalam game? ! Atau apakah dia bepergian dengan Menara Penyegel Iblis kuno? !\nSaya hanya mendengar tentang bepergian melalui buku dan komik. Apa sih perjalanan melalui perjalanan? !\nLalu soroti poin ketiga, apakah dia sudah menjadi protagonis dalam legenda? !","09_b/bjTjS"],["Jadilah pemimpin dunia asing yang asli","原始异世当首领","声四起",1,"46.122.135.68","240403",2412,246,"Xie Yu melakukan perjalanan melintasi waktu dan menjadi pemimpin suku dalam masyarakat primitif\n[1]\nPendeta tua berkata bahwa totem itu menginspirasi:\nPemimpin harus membuat perjanjian dengan pendeta berikutnya untuk membuat sukunya lebih kuat. Jadi seseorang membangunkan Xie Yu dan membuat kontrak dengan Yun Nai.\nAda rumor di suku tersebut bahwa meskipun pemimpin dan pendeta tidur di tikar jerami yang sama, sebenarnya mereka memiliki mimpi yang berbeda.\nOleh karena itu, beberapa orang menyarankan agar Jie Yuduo membuat kontrak dengan beberapa orang.\nAlhasil, saat hendak tidur malam, Yun Nai mengubah posisi baris ke-38, dari setengah-setengah menjadi Yun Nai dan Xie Yu.","03_b/bjTd3"],["Seorang pangeran mertua menikah","一只驸马入赘了","邻草",0,"37.122.135.68","240320",2521,181,"Saya mendengar bahwa putri tertua Kerajaan Sichuan Yuan adalah seorang gadis tetapi dia sangat berambisi untuk mendapatkan takhta dan menggunakan metode kejam untuk menghancurkan semua pangeran. Yang Mulia juga khawatir rambutnya akan berubah menjadi abu-abu sekarang.\nMendengar putri tertua menyukai wanita, Yang Mulia melambaikan tangannya: Mencari wanita cantik!\nWen Yijun, yang melakukan perjalanan melintasi waktu, terpilih menjadi permaisuri wanita pertama Kerajaan Sichuan Yuan, dan menikah di istana putri dengan kemegahan.\nMelihat sang putri menatapnya dengan ekspresi tidak jelas, seorang permaisuri merasa ketakutan.\nWen Yijun: Bisa berkumpul seperti ini berarti kita ditakdirkan untuk bersama. Bagaimana kalau... mari kita coba berhubungan lebih dalam?\nChunyu Yexi: Ya.","20_b/bjSRl"],["Kehidupan Kucing di Belakang Panggung di Dunia Lain","异世界猫猫的回档生活","双尾喵喵",0,"162.37.68","231223",1807,329,"Gadis yang meninggal karena sakit itu membuka matanya dan menemukan bahwa dia telah melakukan perjalanan melintasi waktu dan menjadi Melia, putri seorang pengusaha kaya. Dia sangat gembira saat itu juga!\nRoma Kosong? Bagus.\nApakah ada ilmu sihir dengan efek metafisik? Pedang dan sihir? Bagus.\nTerlepas dari jenis kelamin, kelas dibagi berdasarkan kemampuan? ! Bagus sekali.\n\"Melia, kamu...memiliki darah naga. Kamu...seorang putri sejati. Kamu harus...membunuh raja palsu di masa depan.\"\nPembalasan Putri? Oke, bagus sekali!\nNamun, setelah mengucapkan kata-kata tersebut, sang “ayah” tewas seketika seperti bendera patah, meninggalkan koin emas dan setumpuk hutang.\nBaru kemudian Melia teringat bahwa ini adalah novel keren berjudul \"The Rose Princess\".","23_b/bjR3T"],["Pemanggil Orang Mati","亡灵召唤师","L泗X汐Y",1,"141.68.117","221105",4583,551,"Saya mengucapkan kutukan, bermain dengan kerangka, menyulap orang mati, mengusir hantu, dan bergaul dengan hantu dan succubi, tetapi saya tahu bahwa saya adalah orang baik!\nGerbang neraka, invasi jurang maut, dan di malam api, Qu Weichen kehilangan segalanya.\nMengikat sistem pertumbuhan ahli nujum, tapi diserang oleh undead lagi. Tepat ketika Qu Weichen mengira dia akan mati, sebuah panah ringan meledak, dan ksatria undead itu mati mendadak.\nKetika dia membuka matanya lagi, wanita berjubah putih dengan sutra emas menatapnya dengan lembut, mata coklat mudanya mencerminkan ekspresi malunya: \"Apa yang bisa kamu bayar padaku?\"\nHibernasi, jadilah lebih kuat, balas dendam.\nLawan jurang maut dengan tubuh ahli nujum, usir undead dengan undead, dan semuanya pada akhirnya akan berakhir.","b/bjMId"],["Sang putri ingin menjadi seorang ksatria naga","公主想做龙骑士","酥酒",0,"190.37.122.68","220419",781,18,"Dikatakan bahwa ada seekor naga jahat yang tinggal di Gunung Barat. Ia sangat ganas dan memiliki harta yang tak terhitung jumlahnya. Ia juga telah merenggut putri cantik dan lemah itu. Para prajurit bersiap-siap untuk mencoba menyelamatkan sang putri dan membunuh naga jahat.\nBayi naga menghitung beberapa koin emasnya dan memandang sang putri dengan air mata berlinang: \"Aku...aku tidak bisa mendukungmu, pulanglah.\"\nSang putri diam-diam menjungkirbalikkan prajurit dan pangeran, dan memberikan koin emas dan permata kepada bayi naga. Dia berkata dengan ekspresi lemah di wajahnya: \"Lihat, tidak ada yang datang menjemputku setelah sekian lama. Aku tidak punya tempat tujuan. Aku akan memberimu koin emas. Jangan mengusirku, oke?\"","b/bjKD2"],["Suara seruling di puncak hati [arah peluit]","心尖笛音[哨向]","唐小同学",0,"43.122.68","220301",616,44,"Pemandu yang ceria dan energik namun sial diserang oleh penjaga penuh kasih sayang yang dingin di luar namun panas di dalam.\nStian, penjaga tertinggi di Benua Moyu, memiliki semangat yang baik dan tidak pernah kehilangan kendali, jadi dia tidak pernah memiliki pasangan.\nSampai menara mengambil pemandu yang dimutilasi dan memaksa keduanya berpasangan.\nSemua orang tahu bahwa Diane memiliki kepribadian yang acuh tak acuh dan memiliki sikap dingin terhadap semua orang. Bahkan pasangannya Di Qing belum bisa mendapatkan penampilan yang baik darinya selama tiga tahun mereka bersama.\nHingga terjadi pertempuran besar, Di Qing tewas dalam pertempuran, dan dunia spiritual Stian runtuh dengan meninggalnya Di Qing.\nBaru pada saat itulah dunia bisa melihat sekilas emosi yang dalam dan tersembunyi ini.","b/h7BZ"],["Kehidupan membesarkan keluarga Dewa Serigala Gunung Salju","雪山狼神的养家生活","观火人",1,"120.122.135.68","220215",1504,125,"Saat pertama kali melakukan perjalanan melintasi waktu, Bai Xiaoxiao merasa bahwa dia bukanlah serigala, melainkan seorang pemula. Ada begitu banyak orang dalam pasukan keliling, tapi dia adalah salah satu yang paling menyedihkan.\nBelakangan, semua orang tahu bahwa Dewa Serigala tinggal di gunung salju.\nKehidupan baru Bai Xiaoxiao bisa dikatakan berjalan mulus, hingga ia menggendong seorang bayi, dan bos serigala yang mengeksploitasi hewan lain diculik untuk bekerja pada orang lain.\nOrika: Ayo kita pergi ke gunung hari ini (mari kita mengumpulkan tanaman herbal bersama-sama)\nBai Xiaoxiao: Hebat!\nOrica: Apakah ada serigala yang ingin memakan ubi (bantu aku menanami lahan)\nBai Xiaoxiao: Hebat!","b/h7wd"],["Zaman kuno Nona Zhou","周姑娘的古代日子","聿更",0,"10.37.138.68","220128",752,110,"Kehidupan tidak dapat diprediksi, termasuk laporan kuliah, sengatan panas yang tragis, dan pingsan tiba-tiba di negara yang belum pernah muncul dalam sejarah Tiongkok. Sejak saat itu, Zhou Xiaoling membuka babak indah dalam hidupnya di dunia yang berbeda...","b/h7gw"],["Naga ajaib dan sang putri berhubungan seks","魔龙她和公主he了","闭水",0,"162.37.122.68","220123",1012,129,"Sebagai naga ajaib yang unik, Hagenleis tidak pernah bisa mengemukakan ide untuk merampok sang putri. Dia hanya ingin mengolah tanah dengan jujur, tapi siapa sangka akan selalu ada orang yang menyebut dirinya pemberani dan mengganggunya.\nBerkali-kali dia mengalahkan para pria pemberani dan memaksa mereka untuk bertani di tanahnya.\nSampai dia mengalahkan pria pemberani ke-108 dan menjadikannya sebagai budak, membiarkan pria itu mengolah tanah untuknya.\nDia marah dan tidak puas.\nMengapa orang-orang ini selalu memikirkan cakar hitamnya yang mengkilat yang dapat membelah gunung dan bebatuan dengan satu cakar, sayapnya yang menutupi langit dan matahari, dan kepala naganya yang disukai semua orang?\nSebagai seekor naga, bukankah dia ingin kehilangan muka?","b/h7cc"],["Putri penjelajah waktu sedang mengandung bayiku GL","穿越之公主怀了我宝宝gl","星小仙",1,"37.123.68","211104",2474,276,"Apa yang harus saya lakukan jika saya memiliki seseorang yang saya sukai?\nCheng Junwan: Mengejar.\nNamun, Cheng Junwan tidak pernah menyangka bahwa Putri Lisna yang ia coba kejar selama periode ini sebenarnya adalah seorang gadis misterius yang ditemuinya secara kebetulan saat ia melakukan perjalanan melintasi waktu empat tahun lalu. Dia bahkan sedang mengandung anaknya sendiri.\nCheng Junwan mengangkat dahinya dan berkata: Tapi saya seorang wanita...\nKetika anak-anak tumbuh dewasa.\nCheng Junwan: Putri, mengapa Anda merasa anak itu agak buta...\nLisna: Dia, dia bukan anakmu, tidak seperti itu!\nCheng Junwan:......\nHal-hal yang perlu diketahui saat membaca artikel:\n1. Adik Gong yang jahat dan lembut vs. putri kecil yang lucu, menawan, dan sombong\n2. Alur petualangan, alur emosi, alur alur\n3.","pm/h6fz"],["Pandai besi mengarah ke puncak kehidupan","打铁走向人生巅峰","西长歌",1,"70.68.117","210120",1833,87,"Bai Buxuan, yang terlahir sebagai pandai besi, masuk Akademi Emas Biru untuk melunasi berbagai hutang yang tercatat di buku catatan kecil untuk mendiang ayah angkatnya, dan bertemu dengan roh pedang yang tampan.\nSetelah itu, Bai Buxiu memulai perjalanan panjangnya mengejar bintang.\nTiba-tiba suatu hari, dewa laki-laki Bai Buxiao berubah menjadi dewi.\nOMG, Bu, aku mabuk cinta!\nBergembiralah, Bai Buxuan masih percaya bahwa kekasihnya sedang menunggunya di masa depan.\nLan Ling: EKS? ?\nJadi, begitu Bai Buxu keluar dari bayang-bayang patah cinta, Lan Ling mulai membeli dan menjual dengan paksa: Hei, apakah kamu ingin jatuh cinta? Belilah suami dan dapatkan pedang kuno secara gratis.\nMenempa Idiot Tapi Tidak Menempa (Detak Jantung): Bolehkah memberi hadiah saja...\nLan Ling: Bermimpi.","h1RK"],["Saat jari emas bertemu bos pakaian pria","当金手指遇上男装大佬","L泗X汐Y",1,"169.191.49.141.68","200827",10144,361,"Seperti kita ketahui bersama, syarat-syarat bagi orang yang tidak berguna untuk melakukan serangan balik adalah: putra surga yang disayangi → bakat dan kualifikasinya dihancurkan → budidayanya mengalami kemunduran → dia menjadi sia-sia → dibenci semua orang → pertunangannya dibatalkan → dia kehilangan muka\nSayangnya, Wen Yuncheng juga kebetulan melintasi perbatasan dan mengalami proses di atas. Namun, yang dia dapatkan bukanlah bimbingan jiwa dari seorang bos besar, melainkan jari emas yang menamakan dirinya \"Sistem Pertumbuhan Long Aotian\".\nWen Yuncheng: Tapi... saya bukan laki-laki.\nSekarang setelah pertunangan diputus, sistem menjadi sangat bersemangat: Cepat! Beri tahu mereka bahwa tiga puluh tahun di Hedong dan tiga puluh tahun di Hexi.","h0G3"],["Penaklukan manis iblis GL","魔王的甜美征服gl","双尾喵喵",1,"74.122.68","200622",2892,167,"Raja Iblis Loli dengan Hati Gadis Tsundere\n“Yang Mulia, mohon bekerja keras untuk menaklukkan dunia saat ini.”\n\"Aku menyatakan bahwa segala sesuatu di dunia ini adalah milikku - jadi cepatlah lepaskan ikatan di bagian belakang rokku!\"\nPenjara bawah tanah yang bisa berkembang, panel Raja Iblis penuh harapan, dan Yang Mulia Raja Iblis yang telah melakukan perjalanan melintasi waktu penuh energi!\nMenghadapi kekuatan tempur yang tinggi di mana-mana, Yang Mulia Raja Iblis merespons tanpa ragu-ragu.\nDarah dan api? Raja ini ingin menaklukkan dunia dengan koin emas.\nPedang dan puisi? Cinta dan pengasuhan adalah keajaiban yang sesungguhnya.\nPutri kembar saling bertarung dengan pedang? Saya menolaknya, saya tidak tahan dengan akhir yang menyedihkan dan penuh air mata.","h0dy"],["Kejar pemimpin masa depan suku dalam dua langkah","两步追到部落未来首领","青泥何盘盘",1,"135.68","191031",9537,142,"Begitu Song Fei melakukan perjalanan melintasi waktu, dia bangun dan menemukan bahwa pria dan wanita yang datang dan pergi semuanya terbungkus kulit binatang dan memegang tombak batu. Kemudian dia ditendang oleh seseorang yang mengatakan dia akan melayani putri kecil pemimpin yang terluka itu.\nPada saat yang sama, ada sesuatu yang terlintas di benaknya, dan sederet kata besar muncul: Panduan Mencintai di Dunia Lain—Dua langkah untuk mengajari Anda cara memilih pemimpin suku di masa depan.\nLagu Fei :? ? ?\nSong Fei, yang melakukan perjalanan melintasi dunia berbeda, mulai memeluk paha emas dengan jari emas.\nSuatu hari, Song Fei menemukan Luo Ti dengan wajah memerah, memegang buket besar bunga liar.\n\"Apa ini?\"","hxNG"],["Kelahiran Kembali Kebangkitan GL","重生之觉醒GL","无聊到底",0,"37.53.138.68","190722",5896,202,"Pada tahun 779 kalender Ainota, dewa iblis bangkit, dan api naga membakar seluruh benua, dan seluruh negara Ainota jatuh ke dalam kekacauan. Ketika dunia akan benar-benar jatuh ke dalam kegelapan, roh pengembara dari dunia lain membawa Putri Chang Sheng kembali ke tiga tahun lalu untuk menulis ulang masa lalu.\nSelama perjalanan kelahiran kembali, keduanya secara bertahap menemukan bahwa semua ini jauh lebih berbahaya dan rumit daripada yang mereka bayangkan...\n“Jika akhir dunia terjadi besok, apa yang ingin kamu lakukan sebelum itu terjadi?”\n\"Bawa kamu kembali dan temui kami di awal.\"\nLihatlah bagaimana kami tidak takut pada duri dan menaruh harapan pada awalnya.","hbc"],["Resep dari dunia lain","异界的食谱","诸事皆宜",1,"122.135.151.68","190505",5768,156,"Selain puisi dan jarak, kita juga punya makanan di depan kita. Ini adalah kisah tentang perjalanan ke dunia lain untuk membuka restoran, mencari bahan-bahan dan membuat makanan lezat dalam perjalanan.\nDi dunia ini, hanya cinta dan makanan lezat yang tidak bisa dikecewakan.\nResep-resep fantastis ditemukan di antara barang-barang nenek yang berisi semua cita rasa masa kecilnya.\nMenggunakan bahan-bahan dari dunia lain untuk membuat menu Anda sendiri, keajaiban kuliner yang diwariskan selama berabad-abad masih menginspirasi hingga saat ini.\nDelapan masakan utama dipamerkan bersama, termasuk masakan Cina dan Barat.\nKetika restoran kecil yang telah tidak aktif selama lebih dari sepuluh tahun dibuka kembali, dia disambut oleh berbagai macam pelanggan.\nDing ding ding—selamat datang!","hvKa"],["(Fantasi Barat) Aku mencintaimu, Tuan Pemberani","（西幻）勇者大人我爱你","双尾喵喵",0,"162.68","190411",5316,272,"“Resonator yang tidak terikat oleh benang nasib yang berputar, apakah kamu bersedia menyelamatkan dunia ini?”\n\"Saya bersedia!\"\nDalam terang sang dewi, gadis itu bersumpah.\n\"Kalau begitu, resonansi, tolong jadilah pria pemberani dan selamatkan dunia ini.\"\n\"Dewi, aku ingin menjadi pendamping para pemberani. Aku ingin membantu seorang pemberani sejati. Dia kuat, pekerja keras, dan gigih. Tidak ada kenyataan kejam yang bisa membuatnya menangis, dan dia akan takut pada kejahatan apa pun. Jika ada orang seperti itu, saya ingin menjadi pedang untuk mendukungnya dan perisai untuk melindunginya, sehingga dunia dapat diselamatkan.\"\n\"Jika ini keinginanmu—\"\nDewa menanggapi gadis itu, dan sebuah bintang jatuh ke dalam danau takdir.","hvsN"],["Feng Liang Xuewei","风凉雪薇","唐莩",1,"53.68","181230",4006,171,"Ini adalah masa kekacauan dan kekacauan. Alam semesta berada dalam kekacauan, dan berbagai peradaban lahir dengan kecepatan luar biasa, berkembang pesat, lalu saling menghancurkan dan menghancurkan.\nPerang, perdamaian, istilah, win-win, pembangunan, daur ulang, sepertinya selalu menjadi nada utama hubungan antar peradaban di alam semesta.\nBintang-bintang dan bulan redup, dan perang melibatkan setiap peradaban dengan kekuatan melahap yang tak tertandingi oleh lubang hitam. Entah ia ingin tetap terpojok dan menyusut untuk melindungi dirinya sendiri, atau ia sombong dan berusaha menaklukkan peradaban lain, atau ia terlepas dari dunia dan berusaha menjauhinya dengan sikap yang mulia. Ia tidak bisa lepas dari takdir yang dipaksa untuk berubah dan berperang dalam kobaran api perang.","hsMv"],["Deinosuchus GL","恐鳄GL","九九和",1,"70.123.68","181205",7503,161,"Di musim dingin, Homo sapiens meringkuk di pelukan para Orc agar tetap hangat, tetapi sang protagonis berjalan melewatinya dengan seekor buaya... Ini sangat memalukan.\n\"Orang lain memiliki Homo sapiens yang memeluk Orc agar tetap hangat. Anda, tiran kolam, memeluk Homo sapiens agar tetap hangat di tengah musim dingin. Tinggalkan grup!\"\n\"...Kau memelukku untuk menikmati kesejukan di musim panas.\"\nSaran protagonis: Saat bepergian melintasi benua orc untuk mencari pasangan, jangan mempertimbangkan untuk merangkak.","hsl"],["Diam! Istana ini menolak untuk menggoda","住口！本殿拒撩","墨羽华",1,"70.68","181121",6441,201,"Artikel ini juga berjudul \"Dewi Cahaya Diejek\"\n\"Pembunuh dewa yang seksi selalu ingin meniduriku secara anal dari depan\"\nPara penganut Aynor sama sekali tidak tahu bagaimana... mereka berpikir bahwa Dewi Cahaya yang bermartabat dan anggun itu begitu... nakal dan tidak terkendali?\nThemis berkata: ...haha.","hrJQ"],["Pertengkaran harem yang disebabkan oleh Zhou Heiya","由周黑鸭引起的后宫争乱","威猛狂暴龙",0,"68.117","181015",2701,82,"Zhou Hei Ya Yao Jackdaw, yang telah berlatih selama dua tahun, bangun dan melakukan perjalanan ke permainan otome harem. Dia mengikuti sistem yang aneh dan dapat melihat bilah keterampilan dan mendapatkan ruang.\nAkankah dia mencapai puncak hidupnya mulai sekarang?\nTunggu, kok pria ganteng yang kita janjikan punya payudara lebih besar darinya???\nPencipta: Apa keinginanmu?\nJackdaw: Tolong beri saya ginjal lagi\n1v1\nCP adalah karakter pendukung wanita yang kejam di dalam game\nPahlawan wanita lucu yang dipaksa bermain teh hijau diperkosa oleh berbagai aktor pendukung wanita yang khusus merawat dan menyiksa teh hijau.\nCatatan Takdir: Lord Tianguan membawa menantu perempuannya menuju transformasi","hqXo"],["Kembali ke Qingqiu dan jadilah rubah","回到青丘当狐狸","潇水玄舸",0,"68","180826",6825,150,"Ini adalah kisah tentang seekor rubah bodoh yang ditipu oleh Kaisar Rubah Qingqiu yang licik, tetapi kemudian mengetahui bahwa dia sebenarnya bukanlah rubah bodoh dan pada gilirannya menipu kaisar.\n2. Protagonis artikel ini lucu dan offline. Harap berhati-hati dengan energi tinggi di depan!\nSonny: Rubah betina ini tidak terlalu cerdas. Ini sangat mengkhawatirkan.\nJiuxiao: Rubah ini sangat bodoh dan mudah ditipu","hqxS"],["Nyonya, saya salah [GL]","女主大人，我错了[GL]","雁过吾痕",1,"68","171003",71174,1124,"Nursery Rhyme terbangun dan menemukan bahwa dia dalam masalah.\nIa juga berdandan sebagai karakter pendukung yang suka bunuh diri dan bersaing dengan pahlawan wanita untuk mendapatkan pria.\nUntuk menyelamatkan nyawanya sendiri.\nNursery Rhyme langsung memeluk paha sang pahlawan, \"Nyonya, saya salah.\"","15771"],["Sanno GL","桑诺GL","萧依依",0,"153.138.68","170907",9862,147,"Sebagai iblis rubah kecil di Gunung Qingqiu, Sannuo menidurkan bos besar di penjara bawah tanah Zhongshan, Zhu Ying Membelah Konglong, dan menjadi kebanggaan dunia iblis rubah dalam semalam.\nSetelah malam itu, seekor naga berpikir dengan manis bahwa cinta indah pertama dalam hidupnya akan segera dimulai.\nNamun, Sannuo merasa kemampuan bertarung pada kencan pertama tidak sebanding dan pinggangnya hampir patah. Jika ada kesempatan, dia mungkin tidur dengan orang lain.\nKarena itu, dia memulai kehidupannya dengan diburu oleh pendahulu Dewa Perang Pertama yang penuh dendam.\nIni adalah kisah inspiratif tentang seekor anak naga yang murni dan sombong yang diubah menjadi naga jahat yang gelap oleh iblis rubah yang romantis (Wu","14843"],["Petualangan Dunia Lain Ruby [GL]","露比的异世冒险[GL]","雪之羽时之风",0,"162.191.68","170617",1934,72,"Bawalah game ini bersama Anda untuk melakukan perjalanan melalui fantasi Barat, dan bersaing dengan Long Aotian untuk mendapatkan anak perempuan\nVersi dramanya:\nRuby membawa game tersebut ke dunia lain dan diberitahu bahwa dia tidak dapat kembali ke rumah sampai dia mencapai level 1000.\nJadi untuk meningkatkan dan kembali ke rumah, perjalanan petualangan (mencari kematian) gadis itu dan teman-teman gaynya dimulai!\nDaftar petualangan Ruby\nSelamatkan sang putri√\nPencarian Naga√\nKalahkan iblis√\nSelamatkan Benua (Sedang Berlangsung)\nVersi lucu:\nA: \"Hei, pernahkah kamu mendengar tentang Lu? Aotian? Bi?\"\nB: \"Bukankah ini pahlawan epik yang meninju Raja Neraka, menginjak Dewa Cahaya, dan akhirnya hidup mengasingkan diri bersama tiga ribu gadis lembut? Saya tumbuh dengan mendengarkan ceritanya!\"","5877"]];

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
const GS: number[] = [2,2,2,4,2,0,2,2,2,2,0,0,4,0,2,2,0,0,0,2,4,2,2,0,2,2,2,2,2,2,2,2,2,2];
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
  ".bk-toc a,.bk-toc>span{display:flex;justify-content:space-between;gap:8px;align-items:center;padding:8px 12px;border:2px solid #bfe9e4;border-radius:14px;background:#ffffff;color:" + INK + ";text-decoration:none;font-weight:800;font-size:13.5px;box-shadow:0 3px 8px rgba(15,157,148,0.08)}",
  ".bk-toc small{font-weight:600;color:#5b7371;font-size:11.5px;text-align:right}",
  ".bk-tocn{font-family:" + DISPLAY + ";font-weight:900;color:#ffffff;border-radius:6px 10px 10px 6px;padding:3px 10px;white-space:nowrap;box-shadow:inset 3px 0 0 rgba(0,0,0,0.15)}",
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
