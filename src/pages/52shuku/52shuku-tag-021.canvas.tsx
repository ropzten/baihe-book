import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Kultivasi";
const SUMMARY = "Rak tag Kultivasi katalog novel GL 52shuku: 33 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Kultivasi";
const SUB = "33 novel · tag Kultivasi · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":true},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Memupuk kebenaran dan membina hubungan hanya karena Anda GL","修真修缘只因你GL","时微月上",0,"21.10.77.19","260818",8060,192,"Di mata Mo Jun, tiga hal terpenting adalah: 1. Istri selamat; 2. Istri bahagia; 3. Istri bahagia dan selamat.\nDi mata Shu Qingqian, apa yang dilakukan Mo Jun hanya memberinya tiga reaksi: 1. Sangat pemalu; 2. Sedih dengan aman; 3. Aman manis.\nNamun jika salah satunya hilang, bagaimana cara orang lain mengatasinya?\nArtikel ini didedikasikan untuk hewan peliharaan yang manis! Sama sekali bukan penipuan!","7125"],["Tidak bisakah orang berbulu menjadi abadi?","毛茸茸不能修仙吗","北行客",1,"10.19.167.139.21","260715",3255,52,"Putri sulung perempuan, Miao Ruyan, begadang membaca novel dan tidak puas dengan keluarnya penjahat Hu Shuanghan secara tiba-tiba. Jadi—\nBerita buruknya: Dia memakai buku dan berpakaian seperti kakak perempuan Hu Shuanghan.\nKabar baik: Misinya adalah mengubah nasib penjahat dan memperbaiki plot penjahat.\nNamun, sebelum dia dapat mengambil tindakan untuk menyelamatkan penjahat tersebut, dia mengalami krisis eksistensial dan harus bergantung pada adik perempuan penjahat tersebut untuk bertahan hidup!\nMelakukan hal semacam ini di Wuqingmen, kata Miao Ruyan, sungguh membuat stres! ! !","15_b/bkeya"],["Setelah memupuk keabadian, dia menjadi raja iblis cinta pertama","修仙后成了魔尊白月光","有珩",0,"35.132.19.127.21","260709",6123,182,"Sebagai murid tertua dari Penatua Suyang dari Sekte Jingyun, Yi Qinglan turun gunung untuk membunuh iblis di bawah perintah sekte tersebut. Tanpa diduga, dia secara tidak sengaja jatuh ke dalam aroma setan rubah di tengah jalan dan jatuh pingsan ke dalam kamar wanita asing.\nWanita itu mengenakan jubah hitam, sangat misterius, sedingin dan seindah bunga teratai di lembah. Dia tidak hanya menangani goblin yang sulit dengan lambaian tangannya, tapi dia juga membantunya menyembuhkan lukanya dan memberikan tokennya.\nYi Qinglan tidak pernah melupakan wanita itu, tetapi bertemu dengannya lagi ketika dia turun gunung lagi.\nDalam perjalanan untuk melenyapkan iblis tersebut, wanita tersebut tidak hanya bertarung bersamanya, tetapi juga melindunginya di setiap kesempatan.","09_b/bkevd"],["Budidaya? Itu tidak berarti Anda punya tangan","修仙？那不是有手就行","尔迩",0,"11.19.63.167.50.21","260709",4054,305,"satu\nWen Yi melakukan perjalanan ke dunia kultivasi. Begitu dia membuka matanya, dia melihat bahwa dia berada di sebuah aula, dengan ingatan akan tubuh ini di benaknya.\nSetelah memeriksa ingatannya, dia menyadari bahwa dia saat ini sedang mengikuti upacara magang tahunan Sekte Abadi, dan panel permainan menyala di depan matanya. Sebelum dia bisa melihatnya sebentar, hembusan angin membawanya ke platform tinggi, dan kemudian dia didorong ke arah seorang wanita dengan mata tertutup dan wajah dingin.\nWen Yi mengangkat kepalanya, menatap tatapan dingin orang di depannya, dan seluruh tubuhnya menegang.\nDiam-diam aku mengeluh dalam hati, kecantikannya sungguh indah, tapi keseluruhan orangnya terlalu dingin...\ndua\nGu Wei meninggal di tangan satu-satunya muridnya.","09_b/bkeuL"],["Surga mengirimkan menantu perempuan, dan putri asli dan palsu bersatu","天道送媳妇，真假千金在一起了","星光如你",1,"21","241010",2960,228,"[Pahlawan wanita ganda/saluran wanita/1v1/kultivasi]\nSetelah Nan Xinqiao disambar petir sampai mati, dia menemukan bahwa kultivatornya yang bermartabat telah menjadi putri sejati yang riang, dan dia kebetulan menimbulkan masalah di rumah putri palsu itu.\nDia ingin menyapa dan segera pergi, tetapi dia tidak menyangka akan pingsan di depan pintu rumah saat menerima kenangan itu.\nSetelah bangun, dia melihat dunia yang benar-benar asing dan merasa sedikit takut. Dia memeluk erat lengan putri palsu itu dan berkata, \"Tolong bawa saya masuk!\"","10_b/bjVzI"],["Bos penjahat mencuri bayiku","反派大佬揣了我的崽","那只杨",1,"21","240105",4315,300,"He Lianyi melakukan perjalanan melintasi waktu dan menjadi musuh bebuyutan penjahat di dunia kultivasi.\nSemua orang tahu bahwa Yu Linglong adalah penjahat dari Sekte Abadi. Ia terlahir dengan tubuh menawan alami dan kecantikan yang memukau. Dia mempraktikkan Hehuan Tao dan memimpin murid-murid Hehuan menyebabkan kekacauan di Sekte Abadi, menyebabkan banyak keluarga hancur dan istri mereka tercerai-berai.\nHe Lianyi mengembangkan cara yang kejam. Untuk menyelamatkan semua orang di dunia dan mencegah sekte abadi diracuni oleh gadis iblis, dia bersatu dengan sekte abadi untuk menyerang Yu Linglong.","05_b/bjRGf"],["Seratus juta diturunkan dari nenek moyang","祖传一个亿","白川芥子",0,"21.141.117","230712",9214,583,"Xu Yizhuo memeriksa perusahaan gamenya dan memainkan game populer yang dikembangkan sendiri yang sudah lama tidak berada dalam versi beta terbuka.\nSaya memainkan versi baru yang belum diumumkan, dan saya menggunakan akun pengujian internal.\nSemua nilai disesuaikan dengan batas permainan.\nKekuatan tempur 100 juta.\nSeratus juta batu spiritual.\nAda 100 juta item mulai dari artefak hingga alat peraga misi yang tidak berguna.\nApa yang tidak diharapkan Xu Yizhuo adalah sebelum dia bisa mengendalikan karakter keluar dari desa pemula, dia akan melakukan perjalanan ke dunia game.\nJenis yang mewarisi data akun pengujian.\nXu Yizhuo: \"Anda mungkin tidak mempercayainya, tetapi saya seharusnya menjadi orang nomor satu di dunia kultivasi sekarang.\"","b/bjP88"],["Tulang gila [kultivasi]","疯骨[修真]","一身疯骨",0,"21.70.117","230702",1619,229,"Bayangan di depan, penjelasannya nanti. Jika Anda belum memahaminya sebelumnya, langsung saja ke Bab 34 dan baca sebab akibat sebelum kembali membacanya.\nBaca teksnya terlebih dahulu.\nIblis besar Linqi terlahir kembali di dunia lain secara kebetulan. Dia hanya ingin berlatih keras, bekerja keras, dan mencapai tujuan kecilnya untuk mendominasi dunia kultivasi secepatnya.\nBiarpun ada satu, dua, tiga, empat, lima... masih banyak lagi kerabatnya, iblis besar berkata tidak masalah, dia bisa terbang bersama mereka.\nNanti...\nMo Qi (Lin Qi): Ayah saya adalah kepala keluarga Mo, keluarga teratas di Wilayah Timur Alam Xuantian.\nIbuku adalah Tetua Tertinggi dari Sekte Pedang Wilayah Timur, dan dikenal sebagai Master Pedang.\nKakak laki-laki tertua saya adalah kepala keluarga berikutnya.","b/bjP1g"],["Istriku, selamatkan aku","老婆救我","幻燕",1,"8.21","230629",2236,260,"Saya seorang pembuat onar yang suka menonton keseruan tanpa terlalu terbawa suasana dan suka membuat masalah. Karena kepribadian buruk ini, saya telah menyinggung banyak orang di dunia keabadian. Tentu saja banyak orang yang ingin membunuhku.\nKapanpun saya akan dipukuli sampai mati, selama saya berteriak: \"Istri, selamatkan saya!\", Istri saya yang berkulit hitam, panjang, lurus dan cantik memukau akan jatuh dari langit, memegang pedang di tangannya, dan membantu saya melawan semua musuh.","b/bjPyP"],["Seragam militer warna bunga persik GL","桃花染戎衣gl","缝纫姬",1,"77.21.18","220616",416,106,"Kehidupan pertama-\nDia selalu jatuh cinta dengan Dewa Macan Putih yang mengenakan seragam militer putih. Dia tidak pernah mengubah hobi dan kemampuannya meskipun ada banyak bencana di dunia - dia menyukai pakaian putih, berani, dan pandai bertarung.\nTao Ling yang bodoh baru saja berubah wujud menjadi manusia ketika dia melihat seorang manusia berpakaian putih mendekatinya dan memetik buah persik merah muda dari dahannya – itu adalah buah pertama yang dia hasilkan dalam ratusan tahun.\nHal ini telah berubah selama jutaan tahun.\nTiba-tiba embusan angin bertiup, menyebabkan bunga persik berjatuhan satu demi satu, dan aromanya sedikit mewarnai seragam militer.\nTapi setelah bersama selama beberapa dekade, itu hanyalah perpisahan. Bunga persik rontok dan pakaian putihnya diwarnai merah tua.","b/bjLw4"],["Saya tidak memiliki hubungan dengan adik perempuan saya","我与师妹不谈情","墨白琅",1,"77.8.21","220511",4097,317,"Shang Canchuan menjadi murid utama dari Sekte Budidaya Abadi. Dia adalah seorang muda jenius dan bersemangat tinggi. Dia menjalani kehidupan yang lancar dan tidak pernah menemui kesulitan apa pun. Bahkan adik perempuan juniornya yang cantik, yang menurut semua orang pemarah dan sulit didekati, hanya akan tersenyum lembut saat melihatnya dan memanggil kakak perempuan seniornya dengan patuh.\nDia pikir akan selalu seperti ini di masa depan, tapi nasib tidak bisa diprediksi.\nBertahun-tahun kemudian, Yun Duan berpakaian putih dan tampak seperti makhluk abadi, tetapi matanya yang indah telah kehilangan kilauannya. Suaranya yang biasanya tenang dan tenang sedikit bergetar, dan dia berkata kata demi kata: \"Kakak Senior, kamu tetap di sini, atau aku melepaskanmu.\"","b/bjKYd"],["JADILAH Estetika: Pahlawan Wanita Buronan [Melalui Buku]","BE美学在逃女主[穿书]","温璨",0,"21.37.120.139","220428",897,104,"Lu Suiqiong yang tidak beruntung secara tidak sengaja memenangkan lotre dan melakukan perjalanan kembali ke Bai Yueguang, yang meninggal di awal dongeng estetika. Melihat kematiannya tidak lama lagi, dia memutuskan untuk mengundurkan diri:\nLu Suiqiong: Beritahu bos bahwa saya ingin kembali ke pegunungan untuk bertani!\nSetelah membuka rak buku: Bulan lalu Anda menghancurkan Chronicles of Heaven tanpa memperbaikinya, menggigit kelinci sang putri beberapa hari yang lalu, dan seratus tahun yang lalu Anda dipukuli hingga menangis oleh seekor tikus kecil. Saya membantu Anda menyelesaikan masalah ini, jadi Anda harus bekerja untuk saya selama seribu tahun ke atas.\nLu Suiqiong: Mata ikan mati! Aku sudah lama menoleransimu! Anda bisa mengabaikan ini, hum!","b/bjKNy"],["Terjebak menjadi rumput GL","穿成一棵草GL","七月岸",1,"21.122","220318",2993,153,"Xizhou menjadi sehelai rumput di dunia budidaya.\nRerumputan tersebut merupakan rumput impian biasa, namun yang luar biasa adalah pemilik bidang pengobatan ini adalah kakak perempuan yang seperti peri.\nXi Zhou awalnya mengira Cao Sheng dalam damai, tetapi tanpa diduga, kakak perempuannya berkomplot melawannya, kultivasinya hancur total, dan dia akan segera mati.\nPada saat hidup dan mati, Xi Zhou secara tidak sengaja memasuki mimpinya...\nKetika saya terbangun dari mimpi, kultivasi Kakak Senior sebenarnya telah pulih.\nPengikut: Dapatkah hal ini dikembalikan? Bagaimana?\nKakak Senior: --\n(Dapatkah dia mengatakan bahwa dia tidak dapat digambarkan dengan seorang wanita dalam mimpinya?)\nMulai sekarang…\nKakak perempuan seniornya terluka parah dan tertidur di perahu malam.","b/h7Ss"],["Setelah membaca bukunya, saya jatuh cinta dengan saingan cinta saya pada pandangan pertama","穿书后我对情敌一见钟情了","中二少女尹浅",1,"21.122.47.139","220305",1726,161,"Setelah membaca bukunya, An Yao menjelma menjadi penjahat dalam novel Lily.\nPenjahat ini sangat cantik dan memiliki kultivasi yang luar biasa, namun dia terobsesi dengan pahlawan wanita yang sudah menikah. Dia melakukan segala macam hal buruk dan mati tanpa tubuh utuh.\nAn Yao: Saya memiliki segalanya mulai dari keluarga cantik hingga keluarga baik-baik, jadi mengapa saya harus gantung diri pada pahlawan wanita?\nJadi dia berhenti menguntit sang pahlawan wanita dan memenangkan hati teman-teman di antara para murid abadi. Dia mengandalkan pemahamannya tentang situasi untuk selalu memprediksi peluang musuh.\nAkhir-akhir ini, sering terjadi perubahan di Sekte Abadi——\n\"Pernahkah kamu mendengar bahwa pelaku pembakaran Yu Qing itu gila!\"","b/h7FI"],["Dipaksa bekerja setelah terjebak menjadi pahlawan wanita","穿成女主后被迫营业","倾策",1,"21.122.139","220216",1543,184,"Xu Qingyu memasukkan sebuah buku tentang protagonis wanita yang mengembangkan keabadian, dan menjadi orang nomor satu di dunia keabadian yang dianiaya dengan berbagai cara pada tahap awal, dan kemudian setiap hari di periode selanjutnya.\nMengenai hal ini, dia berkata: Saya memiliki plot di tangan, dan saya ada di dunia! Inilah kehidupan yang indah! ~\\(≧▽≦)/~\nNamun, tidak lama kemudian, Xu Qingyu, yang tidak dapat bertahan dalam ujian tersebut, berubah pikiran: Akan lebih baik untuk mengungkapkan konspirasi penjahat kepada bos yang baik, menjauh dari plot utama, dan menjalani kehidupan makan dan menunggu untuk mati!\nTapi aku tidak menyangka—\nTerperangkap dalam rencana awal penjahat untuk memusnahkan umat manusia;\nBertemu dengan penjahat yang membunuh Guru dan membutakan Kakak Senior;","b/h7xE"],["Memegang pedang dan membawa kakak perempuannya pergi [Puishu]","执剑抱走师姐[穿书]","河沐",1,"21.70.139","211222",6835,868,"#Kamu adalah orang yang ingin aku peluk meskipun aku memegang pedangku#\nFu Yan menyelinap ke dalam novel harem laki-laki tentang menumbuhkan keabadian dan menjadi dewa sambil memanen harem.\nMeskipun plot aslinya membuatnya hangus di luar dan lembut di dalam, untungnya, Fuyan tidak berdandan sebagai salah satu harem protagonis pria, dan dia tidak berdandan sebagai karakter pendukung wanita kejam yang mencari kematian, melainkan berpakaian sebagai pejalan kaki.\nTapi dia bertemu dengan kakak perempuan Bai Yueli.\nBai Yueli, tubuh yin murni di dalam buku, dikembangkan oleh sekte dengan segala upaya mereka, hanya untuk menangkap esensi yin di dalam tubuhnya.","am/h6BP"],["Strategi Lapangan Syura [Kultivasi]","修罗场攻略[修真]","一身疯骨",1,"21.70","211203",1687,170,"Yang paling disukai Qi Qing dan cintanya adalah mengontrol tiga akun dalam game yang sama untuk berteman dengan orang yang berbeda, dan sering kali mengarang cerita dan latar belakang yang menggugah hati untuk diri mereka sendiri, dan mereka bersenang-senang memainkannya.\nKemudian...rompinya jatuh.\nSaat dia membuka matanya lagi, dia muncul di dunia yang benar-benar baru, dan satu-satunya misinya adalah:\n[Panduan lima keindahan di dunia budidaya]\nQi Qinghe: ...Menarik.\nBagaimana seseorang bisa bertahan hidup di antara begitu banyak keindahan dan tetap hidup di ladang Syura?\nQi Qinghe memandang dengan penuh perhatian pada akun emas berkilauan level maksimal yang dia bawa bersama game tersebut.\nIni adalah waktu untuk menguji kemampuan aktingnya.\nKemudian...","am/h6z6"],["Menjadi dewa","变神","爱吃彩虹糖",1,"21.139","211107",724,504,"satu\nSeperti yang diketahui langit, Xie Yingzhou sama sekali tidak tertarik pada novel tentang kultivasi, pencerahan, dan kenaikan menuju keabadian. Dia adalah seorang pembunuh tanpa emosi, seorang pemulung yang telah meninggalkan selera tingkat rendah! Tapi itu hanya karena dia menderita insomnia sehingga dia membaca beberapa novel keabadian kelas tiga yang dia beli di pinggir jalan untuk menghabiskan waktu. Bagaimana dia bisa melakukan perjalanan melintasi waktu?\nDan dia juga melakukan perjalanan melintasi waktu dan menjadi penjahat dan antek yang diteriakkan semua orang untuk dibunuh?\nDan identitas yang dia pakai masih seorang putri yang diusir?\nIni... gaya lukisannya kurang tepat?\nKalau begitu, terus promosikan gaya lukisan yang salah ini! Bagaimana kalau meneliti senjatamu sendiri?","am/h6hd"],["Abaikan Yang Abadi","弃仙","沐枫轻年",1,"21.63.70","211103",2902,441,"Yu Lianxin diplot di kehidupan sebelumnya, dan dia dipenuhi dengan racun jahat dan menjadi gila. Gurunya, Peri Qingyun, menyelamatkan darah murid kesayangannya dan menukar nyawanya dengan Lianxin untuk menghindari penyiksaan.\nAkibatnya, Peri Qingyun terjerumus ke jalan iblis dan dituduh oleh ribuan orang. Kekuatan besar Shenzong bergabung untuk menyerangnya, tetapi Yu Lianxin masih bersama tuannya. Ketika ribuan anak panah menembus jantungnya, dia melihat sekilas rahasia surga, dan baik guru maupun muridnya meninggal.\nWaktu terbalik dan segalanya menjadi hidup.\nDunia hanya mengetahui bahwa murid kesayangan Peri Qingyun dari Lanzong berubah menjadi iblis dalam semalam, menipu tuannya dan menghancurkan leluhurnya, serta menyimpang dari Taoisme.","am/h6en"],["Setelah membaca buku itu, saya menculik cinta pertama dari protagonis laki-laki","穿书后我拐跑了男主的白月光","谢冰",0,"21.139","211102",2043,110,"Wen Hanxiao membaca sebuah buku tentang protagonis laki-laki yang mengolah istana ratu peri, dan menjadi pelayan sekte tanpa akar spiritual. Hatinya dipenuhi dengan keputusasaan.\nTapi dia juga jatuh cinta pada pandangan pertama dengan pahlawan super Bai Yueguang, wanita tercantik di dunia keabadian. Perbedaan antara awan dan lumpur menjadikannya lebih buruk lagi.\nDalam karya aslinya, protagonis laki-laki membunuh Bai Yueguang, dan bahkan menemukan kecantikan yang mirip Bai Yueguang sebagai pengganti atas nama cinta sejati. Bajingan seperti itu harus disiksa. Demi kekasihnya, dia bergegas!\nApakah protagonis laki-laki memiliki sistem strategi?","pm/h6dM"],["Setelah menyusut, saya mengatasi musuh bebuyutan saya [Kultivasi]","缩水后我扳弯了死对头[修真]","一身疯骨",0,"21.70","210922",3825,164,"Yin Wanzhou menjalani kehidupan yang sombong dan angkuh, hidup bahagia dan nyaman.\nAda banyak sekali orang yang takut dan mencintainya.\nHanya Penguasa Tao dari Alam Abadi yang memiliki wajah dingin seperti sepotong kayu setiap kali dia melihatnya, membosankan dan acuh tak acuh. Dia bahkan memukulnya dengan pedang saat dia terluka parah selama pertempuran antara makhluk abadi dan iblis. Dia hanya tinggal beberapa detik lagi untuk menusuk perutnya, tapi entah kenapa dia menarik kekuatan pedangnya dengan resiko serangan balik.\nYin Wanzhou selalu sangat berhati-hati dalam membelanjakan uang. Dia sangat terkejut dan marah pada Chu Daojun ini, dan bersumpah untuk membalas serangan pedang ini.\nNamun...","pm/h54j"],["Pahlawan wanita itu telah membuat kontrak dengan kakak perempuan seniornya","女主她与师姐结契了","1219",1,"21.139","210913",7063,345,"1. Mu Yinfeng memakai buku itu, kembali ke salju dan terlahir kembali, 1V1, HE\n3. Tokoh dalam buku adalah penulis aslinya, dan isi dari penulis asli tidak dapat dipercaya sepenuhnya karena protagonis belum membaca semuanya.\nMu Yinfeng berubah menjadi pahlawan wanita dengan nama dan nama keluarga yang sama dengannya. Meskipun pahlawan wanita ini sangat cantik dan memiliki kultivasi yang hebat, dia adalah pembunuh dan ambisius, dan dia akhirnya mati.\nDan protagonis laki-laki yang dia obsesi sepanjang hidupnya hanyalah bajingan yang menganggapnya sebagai tungku. Kakak perempuan senior yang ditikam sampai mati oleh pedangnya adalah orang yang melindunginya dengan segala cara.\nApa bagusnya menjadi bajingan?","pm/h5vi"],["Semua orang di ruang siaran langsung mengetuk CP saya dan tokoh pendukung wanita saya","全直播间都在磕我和女配的cp","橘味麦芽糖",1,"21.130.122.141.139","210827",4742,119,"Setelah mabuk, sayangnya Lu Qing terikat pada sistem siaran langsung No. 537 dan menjadi umpan meriam di Matthew Xianwen.\nPada malam pertama, saya bersama pasangan wanita yang paling menyedihkan, Yu Tangxian Zun.\n[Ruang siaran langsung langsung menjadi heboh]\n[Bolehkah aku bertanya bagaimana perasaan Lu Shen? 】\nLu Qing: Hanya saja... cukup botak, tapi cukup bagus.\nUntuk mengubah plot keterbelakangan mental dan kembali ke dunia nyata dengan mencapai kenikmatan 3000 derajat di ruang siaran langsung, Lu Qing memutuskan untuk menjilat semua penonton.\n[Siaran langsung sedang berlangsung, hadiah tersedia! 】\n[Kami ingin melihat CP Tangqing manis! 】\n[Jangan menuangkan pecahan kaca ke dalam mulutku, jika tidak, ulasannya akan dikurangi! 】\nTidak, mengapa gaya ruang siaran langsung ini semakin salah!","am/h5i6"],["Terjebak menjadi putri palsu dalam novel tentang budidaya makhluk abadi","穿成修仙文里的假千金","洛小湃",1,"21.10.122.117.139","210723",10663,142,"Ketika Song Wei bangun, dia menemukan bahwa dia telah berubah menjadi pahlawan wanita kejam dalam novel yang dia baca sebelum kematiannya yang mendadak. Tubuh aslinya dimiliki oleh orang tua dan tunangan sang pahlawan wanita.\nDia telah dibudidayakan dengan hati-hati sejak masa kanak-kanak dan diakui sebagai jenius dalam membudidayakan makhluk abadi di Kota Linhai.\nPahlawan wanita tersebut telah tinggal di luar sejak dia masih kecil dan diintimidasi. Setelah dibawa pulang oleh ayah kandungnya, dia ditemukan sebagai sampah semi spiritual.\nDi bawah bimbingan pemilik aslinya, sengaja atau tidak, pahlawan wanita tersebut menderita semua tatapan dingin dan penyiksaan dari sukunya, dan akhirnya didorong dari tebing darah iblis oleh pemilik aslinya dan jatuh ke jalan iblis.","pm/h4OY"],["Setan rubah, tunanganmu hilang [Kultivasi]","狐妖，你的未婚妻掉了[修真]","六出轻吕/霁十三",1,"27.21","200328",4038,287,"Ketika Fu Mengwu masih muda, dia memiliki hubungan pribadi seumur hidup dengan peri rubah salju dari alam atas.\nSebelum kembali ke alam atas, Peri Iblis Rubah Salju membuat janji dengannya untuk kembali dan menikahinya segera setelah dia menjalin hubungan yang jelas dengan pemilik alam atas.\nKemudian, Fu Mengwu dikalahkan\nSatu merpati adalah dua! Ratus! Tahun!\nFu Mengwu :? ? ? Peri iblis, cepat gemuk! Sangat mudah kehilangan tunanganmu seperti ini\nJadi dia mencarinya selama dua ratus tahun tanpa menyerah.\nKerja keras itu terbayar dan saya menemukan... anak rubah salju Suisui yang mengaku menderita amnesia dan hilang!\nSebelum Suisui \"mengembalikan ingatan\"\nAnak rubah salju yang lembut mengambil lengan baju Fu Mengwu: \"Aku masih muda, aku ingin Mengwu menyentuhnya~\"","hztR"],["Piaomiao GL (kultivasi)","缥缈GL（修真）","张晓晨",1,"21","200213",3537,161,"Di antara tiga alam, bunga yang hanya bisa disentuh oleh dewa bernama Piaomiao.\nSetelah perang antara dewa dan iblis, para dewa jatuh, hanya menyisakan dua keturunan dewa.\nLian Hui, putra Dewa Matahari dan Dewa Bulan, awalnya adalah kandidat yang paling diharapkan oleh tiga alam untuk menjadi Kaisar Dewa. Sayangnya, ketika dia berumur tujuh tahun, ibunya, Dewa Bulan, meninggal dan energi iblisnya meningkat. Dia menjadi sia-sia tanpa kekuatan ilahi dan menjadi bahan olok-olok di tiga alam.\nYang kedua adalah dewa bunga dengan kekuatan ilahi yang rendah hati, yang putranya Xian'a dikandung dengan esensi dan darah. Dia tidak memiliki darah bangsawan, tapi sangat berbakat. Dia menggantikannya dan menjadi penguasa gunung suci.","hzcB"],["Budidaya Keabadian: Memelihara Cat GL","修仙之养猫GL","云惘然",1,"21.122.151","190217",19614,718,"CP——Catnip dan Cat (budidaya abadi, keduanya dalam bentuk manusia, jangan panik~)\n[Catnip adalah tanaman yang membuat kucing mabuk dan gatal-gatal saat menciumnya]\nCerita utamanya mungkin tentang seekor kucing serius yang menemukan catnip yang ditakdirkan untuknya, mau tidak mau semakin mendekat, dan akhirnya ditangkap~\nAda jari emas dan makanan lezat acak dari dunia peri. Tentu saja yang terpenting adalah bekerja keras dan bersikap manis~~~","htMk"],["Strategi Budidaya Keabadian: Gadis Pendukung Wanita Dingin GL","修仙之攻略高冷女配gl","七八酱酱",1,"21.55","190118",10985,137,"Limbah(?_?)\nSong Ling mengungkapkan bahwa dia sangat marah ketika peran pendukung wanita favoritnya diubah menjadi umpan meriam. Tanpa diduga, keesokan harinya dia mengenakan tubuh Xia Xun, umpan meriam wanita di dalam buku.\n\"Ran Xu! Selama aku, Song Ling, ada di sini dalam hidup ini, aku tidak akan pernah membiarkanmu dibunuh oleh teratai putih itu! Ubah takdirmu melawan kehendak surga dan lanjutkan perjalananmu menuju keabadian. Aku, Song Ling, akan membantumu mendapatkan kembali apa yang telah diambil darimu di kehidupan sebelumnya!\"\nYa (⊙_⊙), itu mungkin cerita tentang umpan meriam wanita (?) yang datang dari waktu ke waktu dan membawa pasangan wanitanya yang terlahir kembali untuk membalas dendam sambil bersenang-senang dengan selir (?)","htk1"],["Peran pendukung perempuan yang berkualitas dalam dunia budidaya","修真界优质女配","江南魂姑娘",0,"21.169.55.70","181203",7069,18,"Sebagai salah satu tuan rumah terbaik di Quick Travel Bureau, Mo Wan tidak pernah gagal\nPemimpinnya mengatakan dia sangat optimis tentang dia dan memindahkannya ke departemen serangan balik wanita.\nKemudian, Mo Wan, yang belum pernah tersandung sebelumnya, terjatuh.\nDia gagal mempengaruhi sang pahlawan wanita, tetapi diculik kembali ke ruang kerja oleh sang pahlawan wanita\nAktris pendukung sempurna tingkat dewi Qin Niang VS pahlawan wanita kejam yang kelam\nJi San Chang Ge, kalau belum pernah memainkannya tidak akan mempengaruhi pembacaan \"teks\" itu, he","hsgt"],["Budidaya keabadian tidak sebaik teknologi hitam","修仙不如黑科技","江南魂姑娘",0,"21","180106",8312,168,"Sistem: Saya menyelamatkan Anda untuk membantu Anda menjadi abadi! Saya tidak meminta Anda melakukan penelitian ilmiah!\nTang Huan: Oh, apakah Anda memiliki gambar pembuatan mecha yang baru?\nSistem: Tidak! Tidak ada gunanya jika tidak memupuk keabadian! Anda tidak dapat membeli gambar tanpa poin!\nTang Huan: Tidak apa-apa, saya akan pergi dan memupuk keabadian.\nKemudian, Tang Huanlang bertindak terlalu jauh dan terluka parah di Tianyifeng.\nPemimpin puncak yang baik hati berkata: Berjanjilah pada dirimu sendiri untuk menyelamatkan hidupmu.\nTang Huan:...? ? ?\nBagaimana seorang penyelamat bisa mengambil inisiatif untuk meminta nyawanya?\nPendekar pedang yang jahat x otaku yang sangat dingin dan sangat teknis dengan kaki yang panjang","20326"],["Budidaya cinta abadi","修仙之绝恋","橙汁感谢",0,"21","171225",3521,90,"Bencana yang ditakdirkan telah menjalin nasib ribuan tahun.\nDemi artefak tersebut, Feng Wujue menjelma menjadi Feng Qingling dan beribadah di Gerbang Cangqiong.\nRibuan tahun yang lalu Anda berteriak \"Saya tidak berani\"! Sekarang, masih bisakah kamu meneriakkannya lagi?\nLian Ruyan: Jika aku bisa kembali, aku akan mengkhianati segalanya demi dia dan menjadi iblis.\nKisah dua wanita tua yang menghidupkan kembali hubungan mereka (Omong kosong! Saya tidak akan pernah berusia delapan belas tahun selamanya!)\nBingshan adalah peri bodoh dan gila serta wanita centil, tsundere, dan imut","19192"],["Ketika seekor anjing setia kehilangan cinta [Xiu Xian] GL","当忠犬攻不爱了[修仙]GL","欧小可",0,"21.55.110.75","170304",6925,23,"Lin Xiaoqing berubah menjadi Bai Fumei yang jatuh cinta dengan pahlawan wanita dalam novel kultivasi tertentu. Dia meninggalkan keluarganya demi pahlawan wanita, meninggalkan tuannya, kehilangan akar spiritualnya, dan akhirnya diusir oleh pahlawan wanita... peran pendukung wanita.\n屮艸芔茻……\nBunga abu yang besar sekali!\nXiaoqing memutuskan dalam sekejap, jika dia tidak terjun ke drama dan merebut jari emas pahlawan wanita itu, dia tidak akan goyah selama seratus tahun! Dia sungguh menakjubkan jika dia berusaha menjadi orang nomor satu di dunia kultivasi!!\nYah, tapi sebelum itu, siapa yang bisa memberitahunya tentang apa semua ini——\n[Ding! Karakter pendukung wanita No. 1 telah mengaku, tolong tersenyum jahat dan dorong dia ke bawah dan berhubungan seks!]\n[Ding!","7128"],["Saingan cinta dari budidaya adalah pedang [GL]","修真之情敌是剑[GL]","小玉的尾巴",0,"21","170104",4856,122,"Hati sudah mati dan mimpinya terjaga.\nSebagai keturunan Klan Tersembunyi yang melakukan kejahatan keji, Jingxue awalnya mengira hidupnya akan terus begitu sepi dan dingin.\nTanpa diduga, saya tidak sengaja terjerat oleh pria aneh tanpa rasa malu itu.\nTentu saja Anda tidak boleh mengharapkannya, dan Anda tidak boleh menurutinya. Tapi bagaimanapun juga, aku rakus akan kehangatan langka itu.\nDia melangkah ke dunia fana lagi dan mengayunkan pedang tak terkalahkan di tangannya, hanya untuk melindungi orang itu agar tidak berjalan di jalan mulia menuju keabadian.\n“Pedang tidak memiliki nama, orang tidak memiliki nama, dan buku mimpi yang mengunci hati itu sepi.”\n“Tanyakan pada langit, kemana perginya sisa salju setelah turun?”\n\"Dalam hidup ini... aku hanya punya pedang.\"","4945"]];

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
const GS: number[] = [2,4,2,2,2,2,4,2,2,2,2,4,2,4,4,4,2,4,2,4,2,4,4,4,2,2,2,2,2,2,2,0,2];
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
