import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Anak kesayangan langit";
const SUMMARY = "Rak tag Anak kesayangan langit katalog novel GL 52shuku: 39 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Anak kesayangan langit";
const SUB = "39 novel · tag Anak kesayangan langit · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":true},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Terjebak menjadi bajingan untuk menghindari plot dan ditipu oleh pahlawan wanita GL","穿成渣A逃避剧情被女主套路了GL","意想不到",1,"120.18.2.64.49","261219",911,140,"Setelah delapan tahun bekerja keras di industri hiburan, Du Bai, sebagai orang bodoh, berpikir untuk keluar dari industri tersebut, jadi dia membiarkan dirinya pergi, tidak ingin dimanjakan oleh siapa pun. Saat berpartisipasi dalam sebuah variety show, salah satu pemeran bertanya padanya, setelah bertahun-tahun berkecimpung di industri hiburan, adakah orang yang dia cintai atau tidak bisa dia cintai?\n\"Shen Xuejun\"\nSekelompok orang memarahinya untuk keluar dari industri hiburan...\nKali ini netizen sudah tidak tahan lagi. Setengah dari mereka mempertanyakan metode hype Du Bai dan mulai berbohong dengan mata terbuka.","19_b/bkg1p"],["Kucing hitam putih GL","白衣黑猫GL","意想不到",1,"120.101.49.50","261219",180,111,"Ini adalah kisah Gong yang mudah marah dan meledak-ledak serta Ratu Shou yang tenang~\nYe Feiyang adalah kapten Brigade Polisi Kriminal Kota A. Ia lincah, tajam dalam berpikir, dan memiliki kemampuan luar biasa. Satu-satunya kekurangannya adalah ia memiliki temperamen yang buruk dan cenderung gembira dan marah.\nYunxi - Seorang dokter forensik baru dari kepolisian di Kota A, seorang dokter kedokteran. Dia setenang dan setenang namanya, dan penampilannya tetap tidak berubah meskipun Gunung Tai runtuh. Satu-satunya kekurangannya juga merupakan kelebihannya – ketenangan dan lidah yang berbisa.\nSaat es bertemu api, ia mencair dan mencair, berubah menjadi genangan air musim gugur yang bersinar di hatiku...\nEkstra: \"Cinta Hanya Satu Kata\", \"Cinta Tidak Perlu Diucapkan\", \"Rindu, Dirindukan\"","19_b/bkg1n"],["Kelahiran Kembali Perjalanan Waktu: Pangeran Kecil GL","穿越之重生小王爷GL","意想不到",1,"37.101.49.77","261218",373,121,"Zhou Zijing: Pemimpin kekuatan rudal yang muda dan menjanjikan di abad ke-21, dengan bakat militer yang luar biasa.\nKetika kakek pemimpin meninggal, dia kembali ke rumah untuk berbakti dan kehilangan nyawanya dalam perkelahian dengan gangster. Akibatnya, ia dilahirkan dalam keluarga pengikut lawan jenis di Da Qi dan menjadi pangeran muda secara tidak sengaja.\nUntuk melindungi dirinya dan keluarganya dari kecurigaan kaisar, dia bertindak seperti seorang pangeran yang tidak berguna. Demi dirinya, orang tuanya bahkan membantunya menikahi enam menantu perempuan sebagai upaya untuk menutup-nutupi.\nNamun, keenam menantu perempuan itu berpasangan, meninggalkan dia, sang pangeran muda, sendirian.","18_b/bkg1d"],["Secara tidak sengaja menyebabkan bencana pada musuh bebuyutannya GL","一不小心祸了死对头GL","Avel",0,"49.101.167.37.141.70","261211",746,76,"Semua orang di istana tahu bahwa Xiao Lingyue, putri tertua Kerajaan Bupati, dan Xie Wanyin, penguasa kekaisaran, adalah musuh bebuyutan.\nSeseorang yang melindungi kekurangannya begitu melanggar hukum sehingga dia berpikir bahwa Yang Mulia yang berusia delapan tahun harus dimanjakan.\nYang satu tenang dan tegas, merasa bahwa Yang Mulia harus belajar berdiri sendiri.\nKeduanya bertengkar dari Akademi Kekaisaran hingga istana, tidak ada yang melepaskan satu sama lain.\nSemua orang berpikir begitu.\nHingga suatu hari, sebuah sistem yang tidak dapat dijelaskan menjerat mereka pada saat yang bersamaan\nXiao Lingyue, yang sedang dalam perjalanan ke pengadilan, tiba-tiba didekati oleh sistem selir iblis yang merugikan negara.","11_b/bkgud"],["Budidaya: Kembalinya Pedang GL","修真：还剑GL","残蝉落叶",1,"19.18.63.49.53","261122",480,256,"Qiao Shu telah menjadi murid luar di Yueheng Dojo selama lima belas tahun.\nHingga suatu malam, peri pedang berlumuran darah tiba-tiba muncul dan jatuh ke dalam rumahnya.\nPria itu hanya mengucapkan satu kata:\n\"Ayo pergi.\"\nAkibatnya, Qiao Shu terpaksa meninggalkan Yueheng Dojo dan memulai jalan pelarian.\nSejak saat itu, pedang bersinar di malam hari dan mengikuti angin dan hujan.\nSatu kalimat: Yang dicari para petapa hanyalah Jalan Agung Langit dan Bumi.","22_b/bkgbF"],["Ciuman musim panas yang trendi","潮夏吻","柊野",0,"11.120.77.49.170.50","260830",977,32,"Mari kita berhenti di musim panas.\nSatu kalimat: Jadi, haruskah kita berpisah?","30_b/bkeO4"],["Apakah Tuan Jiang berusaha keras untuk mengambil tindakan hari ini?","江总今天努力撬墙角了吗","Kuroko777",0,"11.77.120.49.170.165.64","260811",1664,39,"Anjing setia bola lurus tahun ke-2 dan tahun ke-1 yang lembut dan menghindar\nSaya memiliki masalah kaki di tahun-tahun terakhir saya dan tidak kunjung membaik.\nNon-Shuangjie (memiliki mantan pada usia yang sama)\n[Hobi pribadi dan hiburan pribadi]\nSatu kalimat: Buat kemajuan setiap hari","11_b/bkeA1"],["Adik perempuan adalah cinta pertama dari tiga alam","小师妹是三界白月光","时月笛",1,"49","260105",3300,224,"Dua protagonis perempuan, tidak ada protagonis laki-laki\nKumpulan kakak perempuan senior yang posesif dan kuat\nApa yang harus aku lakukan jika adik perempuanku adalah Bai Yueguang, yang terpilih dari Tiga Alam?\nTidak masalah, kakak perempuan akan memilih cinta yang dipaksakan\nShi Yuan, yang dihukum oleh Surga setelah membantai putra kebanggaan Tiga Alam, sebenarnya selamat.\nBukan saja dia tidak mati, dia bahkan kembali ke hari ketika adik perempuanku menjadi murid.\nDalam hidup ini, aku bersumpah bahwa aku tidak akan pernah membiarkan sekte itu dihancurkan lagi, apalagi membiarkan jiwa adik perempuanku terbang menjauh.\nDi kehidupanku sebelumnya, aku tidak sengaja mengetahui bahwa adik perempuanku adalah Bai Yueguang, protagonis pria yang dipilih oleh Tiandao.","05_b/bkcsH"],["Pacar omega top yang tidak berguna","废A的顶级omega女友","狼夕",0,"2.49","250929",5462,127,"[AX yang lembut dan lemah selalu berpura-pura menjadi jahat O] Song Feiyu dulunya adalah kebanggaan surga, sangat bangga dan sombong, tetapi sebuah kecelakaan mengubahnya menjadi orang yang tidak berguna.\nSampai Gu Yi muncul, dia memancarkan aura yang tidak dapat diakses dan dingin, hampir seperti alfa alami.\nSong Feiyu menyerah dengan sukarela, hanya untuk mengetahui kemudian bahwa pihak lain telah berbohong padanya. Alfa macam apa Gu Yi itu? Dia jelas merupakan omega yang manis dan terkemuka.","29_b/bkaZ0"],["Setelah diincar oleh gadis \"manis\" bermata besar","被大眼睛“甜”妹盯上后","净生",1,"77.101.49","250915",729,51,"Jiang Ruyi: \"Saya benci orang dengan mata besar, dengan bulu mata bening dan eyeliner panjang ditarik ke bawah untuk berpura-pura tidak bersalah!!!\"\n\"Benar-benar?\"\nJiang Ruyi berbalik ketakutan, dan orang dengan jangkrik di mulutnya menatapnya sambil tersenyum.\nFutian: \"Tapi, aku sangat menyukaimu.\"\nSatu kalimat: Yehu kecil × gadis manis yang besar","15_b/bkaMV"],["Permaisuri perempuan salah menyebut Ibu Suri","女驸马但误标记太后","江俯晴流",0,"2.37.49.59.70.117","250727",13938,240,"*Balas Dendam Kehidupan Ganda, Kisah Manis Sadis: Kebanggaan Surga Perut Gelap vs. Tsundere Hitam Putih*\nMulan Shi telah jatuh cinta dengan Putri Meng Jue sepanjang hidupnya, tetapi pada hari Putri Meng Jue berkuasa, dia menghancurkan ketulusannya menjadi bubuk: \"Ketulusan Tuan Mu, di mata saya, tidak berbeda dengan nasi busuk di Pingjin Lane.\"\nMeng Jue menyebabkan dia kehilangan jabatan resminya, menyebutnya sebagai Qian Yuan yang paling tidak berguna, menjebaknya dalam sangkar kecil, dan secara salah menuduhnya melakukan pengkhianatan, dan membantai 137 anggota klannya.\nHujan deras seperti pisau, dan Mulan terjatuh ke dalam genangan darah saat mendengar seseorang menginjak air.","27_b/bkaa8"],["Secara tidak sengaja menerima sang jenderal sebagai pendukungnya","不小心收了将军当靠山","爱丽姐",0,"49.159","250716",1522,66,"1\nShen Si tidak pernah menyangka suatu hari nanti dia akan berakhir seperti ini.\nUntuk membalas dendam, dia berpura-pura menyerah kepada Luo Chu, memperlakukannya dengan perhatian dan kebaikan, dan ingin menggunakan ramuan lembut ini untuk menjatuhkannya. Ini hanya karena Luo Chu memiliki kekuatan besar dan sangat dipercaya oleh permaisuri.\nPutra kebanggaan Luo Chutian memiliki latar belakang keluarga yang kuat, dan tidak banyak orang yang dapat bersaing dengannya. Dia bohemian dan lugas, dan cinta antar wanita hanyalah bumbu baginya, dan sudah menjadi kebiasaannya membuangnya setelah menggunakannya.\nDia tidak ingin menemukan wanita yang bodoh, berani, dan bukan tipenya suatu hari nanti, tapi dia tidak bisa melupakan bibir, telinga, pahanya... semuanya membuatnya terobsesi.","16_b/bjZPG"],["Dia kembali dari penyamaran, dan obsesiku telah berubah menjadi iblis","她卧底归来，我已执念成魔","潇耳",0,"91.49","250611",2876,194,"Seorang Jingxi dan Yan Yan telah menonjol sejak kecil dan benar-benar merupakan putra surga yang bangga.\nMereka diterima di universitas yang sama. Setelah lulus, mereka ditugaskan ke tempat yang berbeda. Tidak ada yang mengatakan apa pun tentang perasaan rahasia mereka yang sudah lama ada.\nSeorang Jingxi kemudian menjadi anggota tim operasi khusus yang pemberani dan tak kenal takut yang sering melakukan misi berbahaya. Berita kematiannya datang kembali dalam semalam, menyebabkan semua rekan, kerabat, dan teman-temannya jatuh dalam kesedihan yang luar biasa.\nKata-katanya bahkan lebih memilukan...\nBertahun-tahun kemudian, dia secara tidak sengaja bertemu dengan seorang wanita yang sangat mirip dengan Xiao Xi.","11_b/bjZwY"],["Kekasih lama","陈旧情人","迦南之野",1,"120.49","250314",346,79,"Trilogi The Lovers telah selesai, dengan preview \"Chasing Nightmares\", dan kolom \"Passengers\" untuk buku selanjutnya dapat dilihat.\nBisakah kamu menandatangani namamu untukku?\nOke.\nBisakah kamu menandatangani namamu untukku?\nBagus.\nChunli×Lindu\nAkan ada batu nisan dengan nama terukir di atasnya untuk Anda dan saya.\nSatu kalimat: Keinginan yang ketinggalan jaman.","14_b/bjYb8"],["Setelah menangkap pemimpin pasukan Qing Leng, dia terpaksa melarikan diri","钓到清冷班长后被迫遁走了","文明岸边",1,"49.99","250313",1700,88,"Seorang wanita muda tsundere dan bodoh yang memancing tanpa menyadarinya\nShen Qing pergi ke sekolah lain karena pemberontakannya. Di sana, dia bertemu dengan seorang pria sombong, mitos yang tak terkalahkan – dewa pembelajaran Fu Huaizhi.\nFu Huaizhi selalu dingin dan suka berbisnis. Kecuali wajahnya yang menarik, yang seperti makhluk surgawi, tidak ada yang lain dari dirinya. Dia sering menginterogasi Shen Qing dengan alasan memeriksa hafalan dan pekerjaan rumahnya, setiap saat.\nSecara kebetulan, keduanya menjadi teman sekamar. Dalam pertemuan berulang kali, Fu Huaizhi adalah orang pertama yang jatuh. Alasannya adalah sebagai berikut:\nShen Qing bertingkah genit, Fu Huaizhi berkata: \"Menjadi centil lagi.\"","13_b/bjYa6"],["Dia","她啊","迦南之野",1,"77.49","250212",412,115,"\"Dia.\"\n\"Dia sangat cantik, hanya...seperti aku menyukainya.\"\n(Chen Ran×Su Yi)\n#Orang yang kucintai bagaikan api yang berkobar, dan cintanya tumbuh bagaikan rumput liar, merambah tanah tandusku yang tandus dan takkan berhenti sampai mati. #\nSatu kalimat: Cinta menjadi kenyataan.","12_b/bjXBu"],["Putri tertua","长公主","问西来意",0,"37.49","241117",1400,158,"Bagaimana dengan penjara dimana satu orang menjadi bawahan sepuluh ribu orang?\nTidak, dia hanya ingin menjadi kaisar.\nSiapa bilang menjadi penanggung jawab pemerintahan tidak ada hubungannya dengan diri sendiri, bersaing memperebutkan debu ungu Chang'an.\nPada hari apa Dongjun mewariskan Feng Zhi dan mengambil alih Yu Jingchun.\n[Putri (Kaisar) × Chang Shi (Perdana Menteri)]","17_b/bjWao"],["Kekasih yang vulgar","庸俗爱人","迦南之野",1,"77.120.49.99","241109",478,110,"Pada Malam Tahun Baru, Zhang Muchen mengedit sekelompok berkah. Pada 23:57, dia menerima balasan——\nTahun demi tahun, kedamaian dan kegembiraan, semuanya berjalan dengan baik.\nQin Wan×Zhang Muchen\nAku sangat vulgar sehingga aku menggunakan mawar untuk mengungkapkan cintaku, dan aku ingin kamu menciumku dengan penuh gairah sebagai balasannya.\nSatu kalimat: Cinta itu gratis.","09_b/bjVRz"],["Apakah Dr. Jiang memulihkan Guru Song hari ini?","江医生今天追回宋老师了吗","真是兔了",0,"77.179.132.49","240822",4836,320,"[Dokter yang mendominasi dan bangga x guru yang dingin, lembut dan cantik]\nIblis besar Jiang Yi memiliki kehidupan yang mulus sejak kecil, memiliki keluarga yang harmonis, dan memiliki IQ yang unggul. Dia adalah pahlawan wanita langka dalam kehidupan sebuah novel.\nSampai usia lima tahun.\nJiang Yi dipindahkan dari ibu kota ke Jiangcheng oleh ibunya.\nDia bertemu lawan pertamanya dalam hidup.\nSong Qing, kekasih masa kecil yang tinggal di seberang rumahnya, memiliki temperamen yang lembut, sopan santun, dan sehalus dan secantik boneka dalam dongeng.\nKedua orang ini mempunyai karakter yang sangat berbeda ketika diam dan ketika bergerak.\nTapi dia punya satu-satunya tujuan, yaitu menjadi yang pertama dalam segala hal mulai dari studi hingga hobi.","22_b/bjUTS"],["Kakak perempuan senior menjadi populer setelah terjebak menjadi sosok kulit hitam di Internet","大师姐穿成全网黑后火出圈了","五篼米",0,"77.120.49.56.117","240523",2747,171,"Song Cheng, kakak perempuan yang bangga di dunia kultivasi, gagal selamat dari malapetaka dan berubah menjadi orang udik yang memasuki industri hiburan karena mengejar bintang.\nDemi mengejar idolanya, orang kampungan ini mengeluarkan uang dan menjadi bintang satu panggung dengan PUA. Begitu perselingkuhannya terungkap, kekayaan keluarganya digali.\nPada hari dia memakainya, pembawa acara bertanya padanya, apakah kamu ingin memilih seorang idola sebagai pasanganmu?\nSong Cheng menghadapi omelan dari penonton dan menunjuk ke platform instruktur di hadapan semua orang. Semua orang mengikuti arah jari dan melihat melewati wajah tampan sang idola hingga aktris kuat Liu Ziman yang berpakaian dingin.\nSuara Song Cheng terdengar jelas: \"Aku tuli nada, maukah kamu menjadi rekanku?\"","23_b/bjTHP"],["Dia yakin dengan teratai putih ini","这白莲花，她当定了","一角缎子",0,"49","240329",2384,331,"Di dunia kultivasi di mana cinta dan kebencian saling terkait, di mana kebencian dan kebencian saling terkait, Wen Ying mendapatkan naskahnya sendiri——\nWow, dia sebenarnya adalah peran pendukung wanita White Lotus yang terkemuka.\nKepala Dao Abadi mengabaikan kehidupan orang-orang, hanya untuk melindunginya; pangeran dari klan naga membunuh saudara laki-laki dan ayahnya, hanya untuk membawa Mutiara Naga Dinghai ke hadapannya; dan ahli pedang, putra surga yang sombong, bahkan menghancurkan budidayanya demi dia dan bersedia menjadi iblis.\nBelum lagi hewan peliharaan spiritualnya, Suzaku, yang merupakan satu-satunya yang dia patuhi, dan kakak-kakak seniornya yang menggendongnya di telapak tangan mereka dan menyayanginya...","29_b/bjTaC"],["Setelah membujuk pahlawan wanita Gu Zaowen untuk menyendiri dan cantik, dia berkumpul dengan saya","劝古早文女配独美后她和我在一起了","姜沉漾",1,"49.122.55.56.139","230629",3453,224,"1:\nFu Yanqi baru-baru ini menjadi kecanduan novel roman kuno.\nTokoh pendukung perempuan dalam buku masing-masing memiliki sikap menawan yang berbeda-beda, dan selama tokoh pendukung perempuan tidak terlibat dengan tokoh protagonis laki-laki, maka masing-masing tokoh kebanggaan surga.\nSetelah melihat pasangan wanita terakhir yang dia cintai dalam bukunya meninggal dalam kecelakaan mobil, dia tidak bisa menahan tangisnya.\nSaat saya mengklik tombol terbitkan, halaman tersebut macet.\nMungkin websitenya lagi down.\n2:\nNamun, setelah Fu Yanqi bangun, dia menemukan bahwa dia telah memakai sebuah buku.\nDia berpakaian sebagai adik perempuan dari protagonis laki-laki dalam novel kuno, dan dia berpakaian sebagai adik perempuan sebelum karakter pendukung wanita pertama muncul.","b/bjPy5"],["Semoga panjang umur, damai dan bahagia GL","许你长安乐GL","七墨宣",0,"37.179.49","220420",458,43,"Upacara pengorbanan surga kaisar baru Meng Yiyao dari Dinasti Sui akan segera tiba, dan ibu kota tampak tenang tetapi sebenarnya bergejolak.\nJuara Hou Huyanjian dan pangeran muda Gong Yuhao dari Kerajaan Yu bertekad untuk memenangkan Putri Anle Meng Hezhi, tetapi bagaimana mereka bisa tahu bahwa Meng Hezhi sudah menyukainya, tetapi orang itu selalu memperlakukannya dengan acuh tak acuh...\nSatu kalimat: Siapa bilang perempuan lebih rendah dari laki-laki","b/bjKEo"],["Terkutuk","在劫难逃","向朝",1,"49.159","211208",1769,225,"Huo Cheng, sebuah nama yang cukup untuk menakuti banyak siswa dari Sekolah Menengah No. 1 Shanghai, sebenarnya adalah orang kaya yang tidak bermoral dari generasi kedua.\nKonfigurasi yang terpilih telah menciptakan karakternya yang nakal dan bohemian, seperti kuda liar yang tidak terkekang, mendambakan kebebasan dan kejelasan sepanjang hidupnya.\nSebagai kekasih sempurna yang diciptakan Tuhan, hidupnya harus selalu dikaitkan dengan produk-produk kelas atas dan terkemuka, belum lagi bersikap rendah hati.\nDia jatuh cinta pada Chi Jinjin, yang sudah jatuh cinta sejak usia dini.\nHal ini memulai hubungan buruk yang akan berlangsung selama bertahun-tahun atau bahkan seumur hidup.\nDia masih ingat saat itu hari hujan yang panas dan lembab.","am/h630"],["Vas hiburan GL","娱乐圈花瓶GL","白日曦",1,"120.49.170.165.56","210924",2057,166,"Sia-sia, tulisan lambat, tidak ada kekejaman...\nAktris yang natural, lembut dan imut diserang oleh harimau yang tersenyum dan agen ratu film (cinta antara dua orang kulit putih dan kaya)","pm/h57r"],["Kaca belakang ganda","双后gl","明也",0,"77.120.49","210312",6770,307,"Tidak ada tempat untuk dua ratu dalam satu gunung. Bagaimana bisa ada dua ratu dalam satu istana?\nTeks lanjutan: bab modern Gong Qing\nSatu kalimat: Harem tanpa pertarungan di istana bukanlah harem yang bagus!","pm/h21H"],["Persik pembunuh tidak berubah","刺客桃不换","随风",1,"101.95.131.49","210312",2487,132,"Tao Buhuan adalah salah satu dari lima pemimpin pembunuh di Maigulou, dan pandai dalam pembunuhan terselubung;\nJiang Yousi adalah hakim ketua Kuil Dali dan pandai dalam berpikir dan menyelesaikan kasus.\nSatu baik dan satu jahat, satu terang dan satu gelap.\nTeman lama bertemu lagi, apakah mereka musuh atau teman?\nSatu kalimat: Perempuan menyamar sebagai laki-laki untuk menangani kasus","pm/h217"],["Saat jari emas bertemu bos pakaian pria","当金手指遇上男装大佬","L泗X汐Y",1,"169.191.49.141.68","200827",10144,361,"Seperti kita ketahui bersama, syarat-syarat bagi orang yang tidak berguna untuk melakukan serangan balik adalah: putra surga yang disayangi → bakat dan kualifikasinya dihancurkan → budidayanya mengalami kemunduran → dia menjadi sia-sia → dibenci semua orang → pertunangannya dibatalkan → dia kehilangan muka\nSayangnya, Wen Yuncheng juga kebetulan melintasi perbatasan dan mengalami proses di atas. Namun, yang dia dapatkan bukanlah bimbingan jiwa dari seorang bos besar, melainkan jari emas yang menamakan dirinya \"Sistem Pertumbuhan Long Aotian\".\nWen Yuncheng: Tapi... saya bukan laki-laki.\nSekarang setelah pertunangan diputus, sistem menjadi sangat bersemangat: Cepat! Beri tahu mereka bahwa tiga puluh tahun di Hedong dan tiga puluh tahun di Hexi.","h0G3"],["Tahun-tahun ketika aku jatuh cinta dengan Pahlawan Wanita yang Benar dan saling membunuh","我与正道女侠相爱相杀那些年","一只大鲨鱼",0,"77.131.49","200111",4238,95,"Gu Jiao memiliki temperamen yang dingin dan mudah tersinggung, dan tidak akan pernah mengatakan apa pun yang bisa diselesaikan dengan pedang.\nKemudian, ketika dia bertemu Qi Weiyu, dia menyadari bahwa dia tidak bisa membunuh momok ini hanya dengan satu pedang!\nQi Weiyu dulunya adalah pisau, tetapi setelah bertemu Gu Jiao, pisaunya menjadi berkarat.","hyRt"],["Mengapa Anda tidak menyebut rubah?","哪狐不开提哪狐","叶涩",1,"49","191209",4788,104,"Dia awalnya adalah putra surga yang bangga, rubah api, dan pemimpin masa depan keluarga rubah, tetapi dia dipuji seperti ini oleh neneknya.\n\"Kamu mungkin hasil persatuan antara ibu rubah dan husky di kaki gunung. Jika kamu berani turun gunung secara pribadi, kamu akan ditangkap dan dimakan, dan kebun binatang tidak akan menerima kamu! Kamu!\"\nIa tidak percaya pada kejahatan, jadi diam-diam ia lari menuruni gunung dengan keluarganya di punggungnya. Begitu sampai di kaki gunung, ia berkedip lima kali sebelum dibawa pergi oleh karung hitam besar. Keesokan paginya, sebuah tanda besar dipasang di pintu masuk utama pasar anjing.\n\"Penjualan hibrida anjing rubah asli, 100 yuan, tanpa tawar-menawar.\"\nBelakangan, dia bertemu dengan seorang wanita yang bahkan lebih vixen daripada vixen. Nasib yang tragis. . . . . .","hy5w"],["Ratu, tolong hargai dirimu sendiri","皇后娘娘请自重","八步莲心",1,"77.54.37.49","190527",23395,136,"(X tahun kemudian) \"Ratu, tolong...\"","hvX4"],["Sang putri lari dari pernikahan lagi","公主又逃婚了","封刃作书",1,"101.37.49.122","190506",14567,114,"Wanita terkenal dari rumah sang jenderal x putri manja dan sedikit nakal\nBahkan jika putri ini meninggal, dia tidak akan pernah menikahi seorang wanita!\nNanti—\nDia hanya takut Chu Zhao akan menyesalinya.\nDia tidak membutuhkan Chu Zhao untuk memberinya masa depan,\nDia hanya membutuhkan Chu Zhao untuk bepergian bersama di sungai dan pegunungan yang indah ini bersama-sama.","hvL0"],["Selalu sangat tenang","一直很安静","冷淡性格",0,"49.158","190104",1695,7,"Sang Ning adalah putra surga yang bangga. Untuk menemukan menantu perempuannya, dia mereinkarnasi hidupnya.\nSemua orang ingin menjadi Li Xiaoyao dan Zhao Ling'er, tetapi untuk film lengkap, seseorang harus menjadi Lin Yueru.\nDia tidak tega menjadi menantu perempuan, jadi dia tidak punya pilihan selain melakukannya sendiri.\nArtikel sadisnya, be, juga sangat singkat.","hsSi"],["Tiga generasi negara","三世江山","沧海惊鸿",0,"49.158","181116",17044,486,"Yuan Youqi memiliki harapan yang tinggi sejak ia lahir.\nDia adalah kebanggaan surga,\nDia adalah pangeran yang paling disukai di Dinasti Wei.\nNamun, hanya sedikit orang yang mengetahuinya\nApa dua rahasia yang ada di lubuk hatinya?\nSalah satunya adalah jenis kelamin aslinya,\nYang kedua adalah obsesi terhadap Gu Heng.\nSampai Gu Heng meninggal secara meyakinkan,\nHingga akhirnya dia menjadi kaisar Wei,\nObsesi itu telah berubah menjadi untaian cinta yang tersisa.\nItu meresap ke dalam tulang dan darahnya dan menjadi bagian dari tubuhnya.\nIni sebenarnya adalah kisah cinta dimana gadis pertama saling jatuh cinta dan identitas gadis kedua terus berubah.\nArtikel ini dia","hrCK"],["Pemandangan bertemu satu sama lain","山水有相逢","九月枫",0,"49","180304",2811,78,"Di sela-sela perseteruan keluarga, tumbuhlah cinta antara putra dan putri.","24622"],["Muyu Liangyuan GL","沐玉良缘GL","小白NO1",0,"37.49","170410",7546,97,"Ketika Qin Mu berusia delapan belas tahun, dia bertemu Wei Hanyu.","6822"],["Hongzhuang Chaotang GL","红妆朝堂GL","八步莲心",0,"101.54.49","170314",4072,67,"Seorang kaisar tertentu mengalami masalah baru-baru ini. Dia menemukan bahwa perdana menteri rubahnya yang anggun sebenarnya adalah seorang wanita yang menyamar sebagai pria! Tidak hanya itu, ia juga menemukan bahwa komandan militernya juga seorang wanita yang menyamar sebagai pria!\nYang lebih meresahkan lagi, keduanya terang-terangan berhubungan seks di ruang sidang!\nAhhhh, ini sangat menjengkelkan. Ayo, bawakan pemerah pipiku. Saya ingin berhubungan seks juga!\nIni adalah kisah tentang seorang kaisar yang menyamar sebagai laki-laki, dan mendorong seorang perdana menteri yang menyamar sebagai laki-laki untuk memenangkan hati seorang marshal yang menyamar sebagai laki-laki. Pada akhirnya, dia membungkuk... dan bunuh diri.","6935"],["Menggambar Cinta sebagai Penjara GL","画爱为牢GL","清楼",0,"77.120.49","170224",3731,60,"Xu Qing mengira dia menjalani kehidupan biasa di Konferensi S, tetapi dari seorang gadis kecil biasa yang \"autis\" hingga \"dewi\" terakhir, ada pasang surut di sepanjang jalan.","7616"],["Cara memecahkan GL ketika pahlawan penjahat berubah menjadi jahat","反派女主黑化怎么破GL","不卷毛",0,"126.49.75","170224",6126,28,"Nan Xiaoyi hanya memiliki satu tujuan memasuki buku ini, yaitu untuk mengangkat penjahat dengan tegak, membesarkan pahlawan wanita dengan baik, menjauh dari pahlawan, dan kemudian menemukannya sebagai manusia anjing…","7612"]];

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
const GS: number[] = [5,1,0,4,2,1,1,6,5,6,0,6,6,1,1,6,0,1,6,1,6,4,0,6,1,1,6,4,6,6,0,0,6,6,6,0,6,1,6];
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
