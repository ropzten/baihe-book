import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Guru dan murid";
const SUMMARY = "Rak tag Guru dan murid katalog novel GL 52shuku: 35 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Guru dan murid";
const SUB = "35 novel · tag Guru dan murid · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":true},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["在清冷师尊怀里装乖",0,"云间寄霜",1,"11.19.63.70.155","261226",400,102,"前世，陆知遥是个只会拖后腿的废物徒弟。 眼睁睁看着师尊谢清疏为了保护她，在断魂山巅神魂自爆，连一丝残魂都没留下。 为了这唯一的执念，陆知遥踏遍九幽，献祭百年寿元与半身修为，逆天改命，换得一场重回拜师那日的重生。 重活一世，面对清冷绝尘的化神剑尊，陆知遥死死敛去体内毁天灭地的极品金灵根，做回了那个连剑都拿不稳、只会红着眼眶往师尊怀里钻的黏人小徒弟。 人前，她是吃软饭的软柿子；人后，她是半夜套人麻袋、单枪匹马杀穿魔族……","26_b/bkg8Y"],["GL di antara detak jantung","心跳之间GL","作者先入坑",1,"120.35.91.63.77.122","261211",1094,136,"Tiga tahun lalu:\nDia magang baru di bidang bedah jantung. Dia masih muda dan pekerja keras. Selama magang, lambat laun ia jatuh cinta dengan dokter pengajarnya yang juga merupakan kakak perempuannya.\nDia adalah seorang ahli bedah jantung yang tegas namun lembut yang tegas dan teliti di meja operasi. Secara pribadi, dia merawatnya dan menyayanginya, tapi dia tidak pernah menyadari perasaannya.\nTiga tahun kemudian:\nCinta rahasia yang dimilikinya tiga tahun lalu tidak bisa terungkap karena undangan pernikahan; reuni tiga tahun kemudian membawa kedewasaan dan keberanian, dan dia mengambil inisiatif untuk mewujudkannya.\nSetelah mengalami pernikahan yang gagal, akhirnya ia menyadari bahwa dialah yang benar-benar mampu membuat jantungnya berdebar kencang.","11_b/bkgue"],["Budidaya: Kembalinya Pedang GL","修真：还剑GL","残蝉落叶",1,"19.18.63.49.53","261122",480,256,"Qiao Shu telah menjadi murid luar di Yueheng Dojo selama lima belas tahun.\nHingga suatu malam, peri pedang berlumuran darah tiba-tiba muncul dan jatuh ke dalam rumahnya.\nPria itu hanya mengucapkan satu kata:\n\"Ayo pergi.\"\nAkibatnya, Qiao Shu terpaksa meninggalkan Yueheng Dojo dan memulai jalan pelarian.\nSejak saat itu, pedang bersinar di malam hari dan mengikuti angin dan hujan.\nSatu kalimat: Yang dicari para petapa hanyalah Jalan Agung Langit dan Bumi.","22_b/bkgbF"],["Guru, jangan mengolah cara kejam GL","师尊莫修无情道GL","晴空伞",0,"19.51.18.63.70","261112",565,95,"[Guru dan Murid: Guru yang Pendiam dan Penghindar x Murid yang Dingin dan Kuat]\n(Lu Jie) Lin Luxian berlatih keras dengan cara yang kejam, memotong tujuh emosi dan enam keinginannya, dan menggunakan kultivasinya untuk menyegel monster selama ribuan tahun.\nUntuk membunuh monster itu, dia secara pribadi menyegel semua kenangan yang berhubungan dengan muridnya Jiang Hemian, dan hanya fokus untuk melindungi rakyat jelata.\nTapi murid yang dia usir dengan tangannya sendiri di masa lalu sekarang menjadi pendekar pedang terkenal yang membunuh dengan tegas.\nSetelah bertemu lagi secara tidak sengaja, Jiang Hemian menatap guru yang tidak mengenalinya, matanya penuh cinta paranoid.\n“Tuan, Anda memupuk jalan kekejaman dan memutuskan semua hubungan pribadi.”","12_b/bkfRX"],["Budidaya? Itu tidak berarti Anda punya tangan","修仙？那不是有手就行","尔迩",0,"11.19.63.167.50.21","260709",4054,305,"satu\nWen Yi melakukan perjalanan ke dunia kultivasi. Begitu dia membuka matanya, dia melihat bahwa dia berada di sebuah aula, dengan ingatan akan tubuh ini di benaknya.\nSetelah memeriksa ingatannya, dia menyadari bahwa dia saat ini sedang mengikuti upacara magang tahunan Sekte Abadi, dan panel permainan menyala di depan matanya. Sebelum dia bisa melihatnya sebentar, hembusan angin membawanya ke platform tinggi, dan kemudian dia didorong ke arah seorang wanita dengan mata tertutup dan wajah dingin.\nWen Yi mengangkat kepalanya, menatap tatapan dingin orang di depannya, dan seluruh tubuhnya menegang.\nDiam-diam aku mengeluh dalam hati, kecantikannya sungguh indah, tapi keseluruhan orangnya terlalu dingin...\ndua\nGu Wei meninggal di tangan satu-satunya muridnya.","09_b/bkeuL"],["Setiap hari saya ingin membelot dari divisi","每天都想叛逃师门","黑糖白茶",0,"11.63.19","260514",3863,103,"Tan Wuyang, yang baru saja memasuki Sekte Qinglan, sudah lama merasa tidak puas dan memikirkan cara untuk bergabung dengan sekolah lain sepanjang hari.\nTuan orang lain semuanya kuat dengan caranya masing-masing, tapi tuanku sendiri seterang angin dan bulan, seterang batu giok...\nGunakan kata tidak berguna untuk menggambarkannya dengan baik.\nKultivasinya dangkal, kualifikasinya biasa-biasa saja, dan tubuhnya lemah. Tidak ada orang lain di dunia ini.\nKetika Tan Wuyang, yang memenangkan kompetisi sekte pertama, ditugaskan untuk melayani di bawah Penatua Yueyao, dia penuh dengan perlawanan.\nDia di sini untuk meningkatkan kultivasinya, bukan untuk menjadi budak orang lain!\nSang guru tidak dapat mengangkat bahunya dan tidak dapat memberikan ceramah kepadanya.","14_b/bkdOH"],["Noda tinta Qingning","墨染清宁","涵笙",0,"35.19.82.63","260312",1706,68,"Bai Youning adalah tetua ketujuh dari Sekte Xuanyi. Seratus tahun yang lalu, dia secara pribadi menusuk jantung Xi Wuya, pelindung kanan dunia iblis, dengan pedang.\nSeratus tahun kemudian, Bai Youning bertemu dengan seorang gadis dengan penampilan yang sama seperti Xi Wuya di pasar fana.\nNamanya Mo Qing.\nDia menerimanya sebagai murid dan mengajarinya secara pribadi. Semua orang mengatakan bahwa Penatua Bai benar-benar mengabdi pada murid baru ini.\nHanya Bai Youning sendiri yang tahu bahwa dia menjaganya di sisinya untuk perawatan dan verifikasi.\nSaya menerima Anda sebagai murid saya untuk melihat siapa Anda sebenarnya.\nTapi saya tidak menyangka orang pertama yang tidak bisa melihat dengan jelas adalah diri saya sendiri.","12_b/bkdfU"],["Mengapa saya memiliki master yang tidak berguna?","我怎么有个废柴师尊","火少食反",1,"11.19.63.50","260206",2475,175,"[Guru dan Murid] [Kultivasi Keabadian] [Kebersihan Ganda] [Cinta Murni] [Panjang Cinta]\nMurid Feng Aotian yang sangat kuat x guru yang tidak berguna\n1]:\nXu Rugui, seorang anak yatim piatu yang memulai jalan menuju keabadian untuk membalas dendam.\nDia sangat berbakat dan telah menjadi murid jenius baru sekte tersebut setelah dua tahun pelatihan. Topiknya sangat hangat dan menarik perhatian.\nFeng Aotian seperti itu tentu saja akan dibenci oleh orang lain.\nGuru abadi memerasnya dan teman-teman sekelasnya meracuninya, jadi dia mulai menyembunyikan kekuatannya dan menunggu waktu, hanya untuk membalas dendam di masa depan.\nKarena alasan egoisnya sendiri, Xu Rugui mengambil pecundang terkenal dari sekte tersebut sebagai gurunya.","06_b/bkcGx"],["Penonton menyaksikan sadomasokisme antara guru dan murid sekte sebelah","围观隔壁宗门师徒虐恋","雾外山",0,"11.131.19.63","260130",3910,202,"Li Jin'an dan Xie Huaixue, Dewa Qingxiao dari Sekte Tao di sebelahnya, adalah musuh bebuyutan. Keduanya berlatih Taoisme bersama-sama, tetapi hasilnya mereka tidak sebaik yang abadi di sebelah, dan bahkan murid yang mereka terima tidak sebaik yang di sebelah.\nSaya secara sepihak membenci orang lain selama ribuan tahun.\nDia merasa bahwa ini semua adalah keuntungan yang didapat dari cara yang kejam, dan tetangganya mengambil keuntungan. Jika tidak, dia seharusnya menjadi sedikit lebih baik.\nSuatu hari, Li Jin'an bermimpi bahwa dia hidup dalam sebuah buku cerita, dan dia menjadi latar belakang kematian dini. Dia secara singkat menyebutkan dalam artikel tersebut, \"Master Pedang Ji Jin dapat dianggap sebagai pahlawan di generasinya, tapi sayang sekali dia meninggal di tengah jalan.\"","30_b/bkcA5"],["Ribuan orang menipunya dan dia menjadi sasaran wanita cantik dari Jiuzhou","万人欺她被九洲美人儿盯上了","雪下屋檐",0,"63.77.115.76.55.50","260122",4593,86,"Lin Zhiqing diubah menjadi umpan meriam yang disiksa. Dalam buku tersebut, dia dicabut status iblisnya karena dia terlalu lemah dan terpaksa hidup di dunia manusia. Dia juga terpaksa berhubungan seks karena fisiknya yang istimewa. Dia bernyanyi dan bernyanyi di depan semua orang setiap malam...\nBelakangan, dia menyinggung penjahat yang menyukai haus darah dan mati.\nDia tahu bahwa titik jangkar yang mengubah plot buku aslinya adalah penjahatnya, jadi Lin Zhiqing, yang telah hilang selama dua belas tahun, kembali ke puncak dan membawa kembali boneka porselen berwarna merah muda dan berukir batu giok.\nBoneka porselen adalah reinkarnasi muda penjahat itu. Dia tidak memiliki ayah atau ibu, dan latar belakang keluarganya sangat menyedihkan.","22_b/bkc5i"],["Peri","诡仙","天在水",1,"77.19.63.18.152.70","250924",5487,283,"[Cp utama: lembut dan tulus (murid) x dingin dan berperut hitam (guru); saling menyerang; DIA; potret grup;]\n1]\nSaat kami pertama kali bertemu di Xishan Taolin, Xie Qingzheng adalah seorang buta dan menjemput Mo Jiangxue yang penuh bekas luka.\nSampai jumpa lagi di Puncak Piaomiao. Dia adalah murid yang paling tidak mencolok. Mo Jiangxue adalah selebritas dari sekte abadi dengan jiwa dingin, jiwa giok dan jiwa es, hati piano, dan pedang pemberani. Tidak peduli betapa kejamnya dia, dia juga bergerak.\nSetelah menjadi master dan magang, dia berkumpul di sekitar Mo Jiangxue setiap hari dan menceritakan beberapa kebenaran yang tulus:\n“Tuan, kamu sangat baik padaku.”\n“Tuan, kemanapun kamu pergi, aku akan mengikutimu.”\n“Aku akan menemanimu seumur hidupku.","24_b/bkaV6"],["Bertindak master dan magang","演技派师徒","丰骨",0,"77.19.150.42.63","250829",1544,216,"Raja iblis amnesia bergabung dengan Sekte Budidaya Abadi sebagai ikan asin, dan ditemukan oleh master sekte selama tarian pedang kelompok. Master sekte dengan berani menunjukkan cintanya dan mengejarnya dengan ganas, tetapi semuanya berakhir dengan kegagalan. Pada akhirnya, dia menyelamatkan negara dan menerimanya sebagai muridnya. Masa saling menguji di tahap awal, jatuh cinta dan membunuh satu sama lain di tahap tengah, dan pertarungan master-murid di mana mereka jujur ​​​​satu sama lain di tahap selanjutnya dimulai.\nSekte Jishi adalah satu-satunya sekte nirlaba di dunia keabadian. Para biksu berbagi semua sumber daya untuk mengembangkan keabadian dalam sekte terlepas dari bakat atau hubungan mereka.","29_b/bka76"],["Putri Qing Leng merayuku dan dia mengandung seorang bayi","清冷长公主诱我后怀了崽","水月清风",0,"105.63.37.122.117","250514",3220,112,"Tuan pengecut yang memakai buku x tuan menghormati pasien yang kecanduan\nKisah manis ala patung pasir, rutinitas harian lucu antara master dan magang~\nHiu itu berjongkok di laut dalam. Suatu hari, dia tertarik dengan suara piano dan muncul ke permukaan. Namun, dia ditipu oleh pria yang memainkan piano dan mengambil pil iblis tersebut.\nSuatu hari, dia merasakan aura pil iblis dan menemukan pembohong pil iblis tergeletak di samping bebatuan di pantai.\nPembohong itu tidak sadarkan diri, bibirnya sedikit terbuka, matanya kabur, kakinya terus-menerus bergesekan, dan napasnya menggoda.\nYueming terguncang oleh penampilannya, dan detik berikutnya tangan pembohong itu melingkari lehernya.","14_b/bjYYZ"],["Menyembunyikan perasaan","藏情","名为落雨",1,"63.122.50","250318",644,76,"Kamu Yuhan x Kamu Qingyin\nKelompok guru-murid sistem pengembangan cinta rahasia dua arah\n“Guru adalah bulan di dalam air, bunga di cermin. Di situlah hatiku berada, dan juga keberadaan yang tidak dapat aku sentuh.”\nLu Xiyan\nPasangan muda menggoda dan menggoda kelompok\n\"Menantu perempuan, kamu hanya bisa mencintaiku!\"\nYan Qingyue x Lan Zuiying\nKelompok tsundere master dan magang semu\n“Semakin dekat aku dengannya, semakin aku tidak memahami perasaanku.”\nKamu Qingli\nKelompok Suster Kerajaan Peri Iblis\n“Berpegangan tangan denganmu, bertarung melawan langit dan bumi, dan naik ke pangkat dewa.”\nNangong CiⅩQionghua\nSaingan saling membunuh\n\"Para biksu dan iblis tidak akan pernah berdamai!\"\n\"Wanita tua yang bertele-tele, menurutmu apakah aku tidak berani melakukan sesuatu padamu!\"\nberakhir dia","18_b/bjYfG"],["Bersalah","犯上","玄笺",0,"77.63.120.70","250304",22346,330,"【Sastra modern! Sastra masa kini! Sastra masa kini! Master dan magang cp! Komentar terbuka! 】\nFu Qingwei, lulusan Universitas C, memilih membakar dupa antara bekerja dan sekolah karena situasi pekerjaan yang sulit. Dia naik ke Kuil Penglai dan menjadi murid Mu Ruoshui, pendeta Tao paling terkenal.\nWanita itu berambut hitam dan berpakaian merah, bertubuh langsing, sepatu bot brokat dan liontin giok, serta jubah bangau berhiaskan matahari, bulan, dan bintang. Ketika dia tidak berbicara, dia memiliki aura keabadian.\nSang guru tidak mementingkan diri sendiri ketika mengajar Taoisme di siang hari, tetapi pada malam hari dia diam-diam naik ke tempat tidur muridnya.\n“Tuan, apakah kamu menyukai wanita?”\n“Tidak menyukainya.”","04_b/bjXRY"],["Tujuh belas tahun setelah kematian Raja Iblis","魔尊死后十七年","江一水",0,"19.82.150.63.117","250302",2652,138,"Sepanjang hidupnya, Qing Ruchen tidak pernah takut orang memarahinya karena membunuh orang dan melakukan segala jenis kejahatan. Dia hanya takut orang-orang akan menuduhnya tidak setia kepada guru dan muridnya, dan merusak Gangchang.\nDia seorang diri membesarkan Feng Lingyu, mengajarinya membaca dan berdebat, mengajarinya latihan Kung Fu, dan mengajarinya untuk mencintai semua makhluk hidup.\nTetapi saya tidak pernah menyangka bahwa suatu hari, Feng Lingyu, yang baru saja dewasa, akan berlutut di tempat tidur, memegang tangannya dan menekannya di dadanya, sambil menangis: \"Saya mencintai Guru lebih dari apapun di dunia ini. Mengapa saya bisa menjadi penguasa tujuh puluh dua istana, tapi saya tidak bisa!\"\nQing Ruchen mengerutkan kening: “Ini tidak sesuai dengan etika.”","02_b/bjXOo"],["Siapa yang Guru tunggu?","师父到底在等谁","张水引",0,"19.184.63.152.70","241215",1699,171,"[Guru dan Murid Lily + Fantasi Budidaya Abadi + Kehidupan Dulu dan Sekarang + Lapangan Shura + Krematorium + Patung Grup + HE]\nDi kehidupan sebelumnya, dia dirasuki setan dan sekarang dia kembali tidak bersalah. Magang yang tergila-gila × Bunga gunung yang tinggi itu kuat, lambat dan penuh kasih sayang tanpa menyadarinya. Master di krematorium.\nPada tahun ketujuh masa pemerintahan Fu Feng, putra terlantar Jiang Zhiti dijemput oleh Jingyue, yang diubah menjadi dunia fana oleh Bodhi Snow dan mengalami bencana, di kaki aliran gunung.\nJingyue, yang menjemputnya, menjadi tuannya, orang yang membesarkannya, membesarkannya, dan melindunginya. Dan dia secara bertahap mengembangkan emosi yang tak terkatakan terhadap tuannya.","15_b/bjWD9"],["Guru berkata itu bukan pasangan yang cocok untukku","师尊说非我良缘","鹤别南山",0,"19.63.158","240519",2454,263,"Yunxi adalah generasi baru jenius di Sekte Huanliu. Dia sangat berbakat, lembut dan baik hati.\nGurunya adalah Penatua Tertinggi sekte tersebut dan orang nomor satu di dunia kultivasi, bernama Chang Yuan.\nSemua orang mengatakan bahwa Yun Xi tidak boleh berlatih dengan Chang Yuan, hanya karena Chang Yuan pernah berkata bahwa murid-muridnya harus mengikuti jalannya.\nPotong akar cinta dan buktikan kebenarannya dengan kejam.\nPada usia delapan belas tahun, benang merah takdir menjerat guru dan murid Yunxi. Semua orang di dunia mengeluh bahwa mereka belum pernah melihat cinta yang begitu dalam; mereka juga menyesali bahwa mereka ditakdirkan tetapi tidak ditakdirkan.\nChang Yuan jarang melembutkan matanya: \"Menjadi kejam bukan berarti kamu tidak boleh emosional, lakukan saja sesukamu.\"","19_b/bjTFo"],["Master dan magang jenius memasuki dunia sastra","天才师徒闯荡文坛江湖","九臾",0,"63","240508",508,51,"Ini menceritakan kisah Jiu Yu, seorang penulis berbakat yang menjadi guru pada usia sebelas tahun, dan gurunya yang berbakat Yiyi (Zheng Yichu), yang \"memasuki dunia\" di dunia novel.\nDia menjadi guru pada usia sebelas tahun, menjadi terkenal di industri pada usia empat belas tahun, dan memenangkan banyak penghargaan sastra nasional. Ketika dia masih kecil, dia pemalu dan nakal, lugu dan manis. Jadilah mandiri dan bertanggung jawab ketika Anda dewasa\nPada usia 18 tahun, ia menjadi terkenal secara internasional dan terkenal di seluruh dunia. Banyak orang yang ingin memujanya sebagai guru mereka, tapi dia hanya berkata: \"Kita semua berasal dari jalur yang sama, transmisi tunggal.\"","08_b/bjT7D"],["Setelah kematian Raja Iblis, dia berubah pikiran ke naskah roman master-murid","魔尊重生后改拿师徒恋剧本","江寄言",1,"77.19.169.63.6.139","231230",2915,185,"Zhu Jiyun, karier yang mengkritik iblis, terlahir kembali.\nDia membangunkan ingatannya dan menemukan bahwa dia benar-benar telah membaca buku itu.\nPada saat yang sama—\n[Ding - Sistem strategi serangan balik karakter pendukung wanita hadir untuk melayani Anda dengan sepenuh hati. Saya akan mencoba yang terbaik untuk membantu Anda membimbing pria berkualitas tinggi dalam artikel ini, menyelesaikan pencapaian strategi serangan balik karakter pendukung wanita yang kejam dan menjadi kekasih, memenangkan kembali pria tampan, dan mencapai puncak kehidupan. 】\nZhu Jiyun: \"?\"\nKetika dia mengetahui bahwa ini adalah sistem strategi cinta yang seharusnya muncul ketika dia menelusuri buku-buku di kehidupan sebelumnya.","30_b/bjRAL"],["Menteri yang berkuasa","权臣","孤舟煮酒",0,"54.131.63.37.64.70","231230",1012,150,"Ini adalah plot kuno dengan plot, di mana seorang wanita menyamar sebagai seorang pria, jatuh cinta secara diam-diam, menikahi seorang istri dan seorang suami, tetapi keduanya murni, dan guru serta muridnya jatuh cinta, saling membunuh, dan menebus satu sama lain.\nTahap awal: Guru yang terlihat lembut namun sebenarnya tidak bermoral dan merupakan putri yang lugu dan penuh kasih sayang\nTahap selanjutnya: tuan yang dipenjara (guru) & permaisuri gila (putri)\nBai Ziyu: Kembali dari kematian dengan kebencian yang mendalam, dia naik dari lumpur ke puncak kekuasaan selangkah demi selangkah, berpura-pura menjadi pria sejati seperti makhluk abadi, dan dengan hati-hati berencana untuk membuat semua orang yang ternoda darahnya membayar harganya.","30_b/bjRAk"],["Tentang bagaimana Guru bisa keluar dari bahaya besar","论师尊该如何摆脱高危","薄西",1,"77.63.139","230703",1854,224,"Untuk mengubah novel sadomasokis kuno tentang guru dan murid yang terlahir kembali, Yin Xinxue harus berdandan sebagai guru yang dingin dan cantik di pegunungan salju untuk mencegah murid yang terlahir kembali menjadi hitam dan menyelamatkan dirinya dari nasibnya yang tak terlukiskan.\nKetika muridnya melakukan kesalahan, Yin Xinxue membereskan kekacauan itu untuknya, mengikuti instruksi dan menggunakan kesabaran paling lembut di dunia.\nSistem: 'Akhir: tak terlukiskan. '\nMagang tersebut menyebabkan masalah besar, dan berbagai sekte serta keluarga bergegas menyerangnya. Yin Xinxue berdiri di depannya, \"Muridku, siapa di antara kalian yang berani menyentuhku?\"\nKali ini, Yin Xinxue mengira dia bisa mengesankan muridnya bagaimanapun caranya, tapi dia tidak menyangka—","b/bjP1H"],["Setelah terjebak menjadi master dalam novel \"Master and Disciple\"","穿成师徒文里的师尊后","问西来意",1,"63.117.139","211206",2233,308,"Wei Han benar-benar melakukan perjalanan melintasi waktu.\nDia melewati dongeng berjudul \"Murid Pemberontak Selalu Ingin Menyinggung Orang Lain\" dan menjadi... master di dalamnya.\nMurid tertua, Su Wei, memiliki bakat unik dan tak tertandingi di dunia. Namun, dia ingin membuat kesalahan dan mewarisi bakat dan harta tuannya selangkah lebih cepat dari jadwal.\nSuara murid kedua sejernih angin laut dan awan biru, dan bulan bersinar terang di malam hari. Namun, hatinya tertuju pada ketenaran dan kekayaan, dan dia ingin mewarisi posisi tuannya sebagai pemimpin puncak sejak dini.\nMurid ketiga, Yu Yan, lemah dan manja, dan disukai oleh Yifeng. Dia tidak berniat membunuh tuannya...tapi dia ingin memiliki tuannya sepenuhnya.","pm/h61W"],["Abaikan Yang Abadi","弃仙","沐枫轻年",1,"21.63.70","211103",2902,441,"Yu Lianxin diplot di kehidupan sebelumnya, dan dia dipenuhi dengan racun jahat dan menjadi gila. Gurunya, Peri Qingyun, menyelamatkan darah murid kesayangannya dan menukar nyawanya dengan Lianxin untuk menghindari penyiksaan.\nAkibatnya, Peri Qingyun terjerumus ke jalan iblis dan dituduh oleh ribuan orang. Kekuatan besar Shenzong bergabung untuk menyerangnya, tetapi Yu Lianxin masih bersama tuannya. Ketika ribuan anak panah menembus jantungnya, dia melihat sekilas rahasia surga, dan baik guru maupun muridnya meninggal.\nWaktu terbalik dan segalanya menjadi hidup.\nDunia hanya mengetahui bahwa murid kesayangan Peri Qingyun dari Lanzong berubah menjadi iblis dalam semalam, menipu tuannya dan menghancurkan leluhurnya, serta menyimpang dari Taoisme.","am/h6en"],["Panduan Master Alkimia Buddha untuk Membesarkan Murid GL","佛系炼丹师养徒指南GL","嫩菜头",1,"63.122.139","210303",7551,238,"Saya tidak sengaja melakukan perjalanan melintasi waktu dan menjadi bos penjahat dalam buku tentang Astronomi Feng Ao...\nbawahan...\nbawahannya.\nSu He menangis dan memutuskan untuk memiliki hubungan baik dengan sang protagonis.\nHubungan apa yang lebih kuat dari guru-murid?\nSu He dengan senang hati menerima protagonis \"sampah\" yang dipandang rendah, dipukuli, dan dimarahi oleh orang lain, dan membesarkannya di puncak hatinya.\nNamun, murid magang itu telah dewasa dan memandangnya seolah ada sesuatu yang salah. Bagaimana dia bisa tahu?\nSatu kalimat: Hei hei hei, aku memperlakukanmu sebagai muridku","pm/h2tR"],["Guruku sayang","我亲爱的师父大人","明莫",1,"63","201207",2493,136,"Ini adalah kisah tentang seorang bos yang terkadang menyendiri dan kekanak-kanakan serta seorang gadis penjelajah waktu yang selalu naif.\nIni adalah kisah tentang seorang guru yang terlihat dingin namun hatinya cemburu dan seorang murid yang terlihat manis namun sebenarnya jahat.\nSatu kalimat: Bulan terbit dan bersinar, dan orang-orang luar biasa terbakar.","h12n"],["Gunung kita","我们这座山","安度非沉",0,"63.53","201206",1877,453,"\"Mari kita berfoto bersama. Silakan antre, semua master abadi. Oke, tiga dua satu, mari kita semua tertawa bersama.\"\nGuru telah melihat dunia dan melihat ke kamera dengan tenang.\nKakak perempuan senior tidak menyadari kecantikannya sendiri dan meninggalkan foto dengan ekspresi dingin.\nKakak laki-laki itu tertawa tidak pada tempatnya, dan karena dia begitu bersemangat berdiri di samping kakak perempuannya, dia kentut.\nAku berdiri di samping kakak perempuanku dan tersenyum bahagia. Kami adalah satu-satunya empat master dan magang di gunung ini.\nKetika makhluk fana mengirimkan foto itu, saya membukanya dan melihat orang kelima berdiri di samping saya.","h11l"],["Orang yang memalukan","有耻之徒","讨酒的叫花子",1,"63.122","200629",9868,182,"Mu Qing naik gunung untuk bermeditasi dan menjemput iblis rubah di jalan.\nSetan rubah berubah malam itu. Dia menggairahkan dan cantik, dengan pinggang ramping dan kaki telanjang. Dia berbaring telentang seolah-olah dia tidak memiliki tulang, dan ekornya yang berbulu halus bergoyang ringan.\nMu Qing: \"...\"\nGrandmaster yang jujur ​​x rubah berekor sembilan yang tidak berpendidikan\n1. Esai guru-murid;\n2. Membangkitkan iblis rubah dengan cara berbeda, dengan latar belakang non-kultivasi.\nJudul asli artikel ini adalah \"Tak Tahu Malu\", namun diubah karena adanya kejanggalan.\nSatu kalimat: Mengapa Guru tersipu?","h0je"],["Guru selalu suka menghisap kucing ini [Melalui Buku]","师父总爱吸本喵[穿书]","六出轻吕",1,"63.18.120.170.139","200612",3280,168,"Master serigala putih yang bodoh dan magang kucing hitam yang lembut dan lucu\nSerangan timbal balik 1v1, hewan peliharaan lucu + pelatihan, perjalanan harian\nYunli adalah monster lucu dan agung yang tinggal di kota masa depan.\nSuatu hari, dia secara tidak sengaja merobek lorong ruang-waktu dengan cakarnya dan memasuki kisah cinta manis antara master dan muridnya.\nDia berubah menjadi kucing hitam kecil yang galak di alam rahasia. Dia dijemput oleh penatua penegak hukum yang datang untuk berpatroli dan menjadi murid kecilnya.\nTak lama kemudian, Yunli menemukan masalah besar\nKepribadian keren penatua penegak hukum ini tampaknya telah benar-benar runtuh? !\nPenatua penegak hukum dalam novel aslinya: Tidak masalah, apapun yang Anda inginkan baik-baik saja.","hzUY"],["Murid, tuanku telah kembali untuk memanjakanmu [terlahir kembali]","徒弟，为师回来宠你了[重生]","六出轻吕",1,"36.63.123","200321",8515,358,"Master serigala putih yang lembut dan sombong x murid iblis naga yang lucu namun ganas\nKehidupan ganda master dan magang 1v1\nChu Huaishuang membesarkan muridnya selama sepuluh tahun, dan pada malam pernikahannya, dia menemukan bahwa dia adalah iblis naga dengan darah spiritual yang menyembuhkan.\nMagang itu diculik oleh penggarap jahat setelah dia berubah menjadi naga. Kemudian, ketika mereka bertemu dengan pedang, Chu Huaishuang dengan enggan menebas tangan muridnya dan mati bersama sambil memegangi tubuhnya.\nTerlahir kembali sepuluh tahun yang lalu\nChu Huaishuang: Jagalah baik-baik teman Taomu di kehidupan ini.\nDimanjakan dan dibesarkan, murid kecil itu memanifestasikan tubuh iblisnya terlebih dahulu, dan melingkarkan ekor naganya di sekitar Chu Huaishuang.","hzpx"],["Memainkan permainan peran dengan subjek misi obsesif setiap hari","每天都在和走火入魔的任务对象玩角色扮演","一天八杯水",0,"63","200116",7577,215,"Luo Qu diperintahkan untuk menyelamatkan seorang wanita cantik dalam kesusahan yang tidak pernah menunjukkan wajah aslinya. Dia tidak pernah menyangka bahwa meskipun kecantikan ini sangat ahli dalam seni bela diri, dia akan menjadi terobsesi setelah jatuh dari tebing.\nNona Wei Er yang terobsesi menjadi ratu drama papan atas, dan dia tidak lebih dari seorang ratu drama, tetapi dia harus terikat untuk bergabung dalam drama tersebut.\nDari menjadi raja serigala dan mangsa menjadi aktor dan dermawan, bahkan tuan, murid magang, dan saudara perempuan pun terpaksa mengalaminya. Luo Jin bertanya-tanya setiap hari berapa banyak cerita yang telah disusun oleh Nona Wei untuk dirinya sendiri.\nAnugerah penyelamatan jiwa harus dibayar kembali dengan sumber air.\nBagaimana cara melaporkannya?","hyTI"],["Mengubah Feixue","长亭飞雪","沐枫轻年",0,"63.75","191125",4817,88,"Satu:\n\"Sejak Qing'er bisa mengingatnya, dia hanya memperhatikan Guru.\"\nTeng Xuanqing diam-diam menyukai tuannya selama bertahun-tahun.\nGuru bagaikan bulan di pegunungan dan bunga dalam mimpi.\nNamun tidak peduli berapa tahun telah berlalu, di mata Guru, dia tetaplah murid kecil yang bodoh seperti pada awalnya.\nDia ingin menjadi kupu-kupu hitam di lengan Guru. Meskipun dia bukan cahaya lembut di hatinya, dia akan selalu berada di sisi Guru.\nAda paviliun panjang di jalan kuno, dan turun salju saat larut malam.\nTidak ada penyesalan dalam hidup ini, tidak ada penyesalan dalam hidup ini.\nDua:\nAnak itu adalah malapetaka dalam hidupnya.\nItu adalah iblis dalam dirinya dan obsesinya.\nDia seharusnya tidak berhati lembut sejak awal.\nTapi jika semuanya dimulai dari awal,\nDia masih tidak tahan, tidak bisa melepaskannya.","hypY"],["Ada bandit di Zhongshan","钟山有匪","甘若醴",0,"63.70","191122",5932,481,"Sulit sekali untuk menuliskannya, mungkin itu hanya postingan kesenangan diri sendiri.\nGuru dan murid palsu, budidaya sejati (bukan\nGaris cinta menghangat perlahan di tahap awal, dan kemudian mulai meledak setelah gulungan berakhir.\nSang protagonis sangat berbakat ketika dia keluar. Jika dia tidak giat belajar dan berlatih keras, dia masih bisa naik level di tahap selanjutnya dan menjadi bos, bahkan lebih durhaka. Jika ia beruntung dan tidak mengalami musibah atau penyakit, maka siasat dan tipu muslihatnya akan selalu berhasil hingga akhir. Dia memiliki pikiran yang aneh dan tidak dianggap lembut. Dia melakukan segala sesuatu sesuai dengan emosinya, tidak memainkan kartunya sesuai dengan rutinitas, banyak bicara, sombong dan sombong - ketika dia kuat, ini disebut percaya diri.\nOrang baik?","hymQ"],["Apakah Guru senang?","师父心悦否","十里梦歌",0,"63","190514",13599,198,"Dalam perubahan besar yang tiba-tiba, keluarga Feng Xiya hancur.\nMungkin Tuhan mengasihani dia sebagai seorang yatim piatu, mengizinkannya bertemu Yaozhou dan guru yang paling dia cintai dalam hidupnya ketika dia putus asa.\nYaozhou mencintainya, melindunginya, mengajarinya, dan menemaninya,\nDia memiliki hubungan mentoring dengan Xi Ya, tetapi Xi Ya memiliki cinta yang tidak berani dia ungkapkan.\nPerasaan ini tidak dapat diungkapkan, cinta ini bahkan lebih sulit untuk disembunyikan,\nDemi tuannya, dia bisa pergi ke hutan belantara, menginjak lautan, menghadapi makhluk abadi di dunia surga, dan bahkan menjadi abadi dan menjadi iblis. Dia tidak akan pernah berubah pikiran.\nDia ditolak oleh dunia peri dan membelakangi Yaozhou, saling berhadapan melintasi jutaan debu peri.","hvQw"],["Changqing Ci (Kelahiran Kembali)","长清词（重生）","花落时听风雨",0,"63","180818",12408,254,"Guru dan murid jatuh cinta, tapi semua orang meninggalkan mereka!\nSepuluh tahun mabuk cinta, dua cinta seumur hidup!\nSaat dia terlahir kembali, dia mengira dia akan terlahir kembali sendirian dengan kenangan, tapi pada akhirnya, dia bukanlah satu-satunya yang membawa kenangan menyakitkan.\nYang tidak berubah dari kehidupan sebelumnya adalah keduanya terjerat kembali.\nKetika dia berdiri di puncak tingkat kesembilan, semua orang berteriak, \"Seorang wanita jatuh cinta dan menjungkirbalikkan dunia.\"\nKetika seorang wanita menjadi kaisar, dunia telah terbalik. Apa salahnya membalikkannya lagi!","hqrb"]];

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
const GS: number[] = [2,1,2,2,2,2,2,2,2,4,2,2,0,6,1,2,2,2,6,4,0,4,4,2,4,6,6,6,4,6,6,6,6,6,6];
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
