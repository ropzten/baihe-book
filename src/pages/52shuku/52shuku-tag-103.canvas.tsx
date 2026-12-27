import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Era Republik Tiongkok";
const SUMMARY = "Rak tag Era Republik Tiongkok katalog novel GL 52shuku: 34 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Era Republik Tiongkok";
const SUB = "34 novel · tag Era Republik Tiongkok · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":true},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Qincheng Yuemeng GL","琴城月梦GL","一只海蛎",0,"75.70.103","261115",388,110,"Republik Imajiner Tiongkok/Tahun Anjing Setia × Menahan Kepala/Memperkuat/Berlari Perlahan ke Dua Arah/Hilang dan Ditemukan\nPei Xinyan adalah kepala staf termuda di Qincheng. Dia rasional dan tenang, tidak pernah membiarkan emosi mempengaruhi dirinya, dan tidak pernah membutuhkan teman siapa pun.\nNamun upaya pembunuhan memaksanya menerima pengaturan ibunya dan perlindungan Ning Yan.\nNing Yan pendiam, keras kepala, dan tidak pandai mengekspresikan dirinya, tapi dia selalu muncul saat Pei Xinyan membutuhkannya.\nSampai kemudian, dia secara bertahap menemukan bahwa perhatian Ning Yan padanya tampaknya diam-diam telah melampaui batas yang harus diberikan seorang bawahan kepada atasannya...\nPei Xinyan mendekati Ning Yan dengan putus asa.","15_b/bkfVs"],["Lianxiangban","怜香伴","童心客",0,"10.103","261027",214,44,"“Kami bermimpi bersama di malam hari, kami memakai riasan yang sama saat fajar, dan bunga-bunga di cermin seindah satu sama lain. Kamar kerja bernyanyi satu sama lain selangkah demi selangkah, seperti suami dan istri. Dari kehidupan ini ke kehidupan selanjutnya, kami bergiliran menjadi burung phoenix, menjungkirbalikkan tenda pasangan.\n(Dinasti Qing) \"Sahabat Lian Xiang\" karya Li Yu","27_b/bkfBV"],["Anjing judi pertama di rumah sakit","深院第一赌狗","客怀墨",0,"10.174.70.103","261013",312,53,"[Gadis kecil yang dingin di luar dan panas di dalam, serta tingkat pekerjaannya yang sangat rendah, memiliki lidah yang sedikit berbisa, tetapi dia lurus dan cantik, dan bibi keenam terlalu agresif]\nSebagai gadis paling rendah dan paling tidak mencolok di rumah Liu, Qiuniang tampak terlalu pendiam, sampai-sampai menjadi membosankan.\nTapi tidak ada yang tahu kalau gadis yang terlihat acuh tak acuh ini sebenarnya telah menahan nafas dan menekan emosi yang kuat selama tujuh belas tahun.\nQiuniang tidak ingin dipandang rendah oleh orang lain sepanjang hidupnya. Dia ingin melawan dan memanjat sampai tidak ada lagi yang berani mengganggunya dan dia bisa hidup damai.","13_b/bkfzK"],["Nyonya membongkar sudut tuannya","夫人撬了老爷的墙角","阴卯",0,"11.82.167.103","260728",3246,32,"cerita pendek\nRubah kecil yang malang menderita × Serangan wanita yang lembut\nTuannya memiliki selir baru di kamar ketigabelas. Saya mendengar bahwa dia datang dari selatan.\nShen Zhi meliriknya ketika dia sedang menyajikan teh.\nBibinya terlalu goyah, dan teh membasahi lengan bajunya. Dia segera berlutut di tanah, memegangi lengan bajunya dengan ketakutan: \"Tolong hukum saya, Nyonya.\"\nBai Xiwei mengangkat kepalanya, mata rubahnya dipenuhi air mata dan rasa malu, menatapnya dari bawah.\nShen Zhi melihat dengan jelas bahwa itu adalah sebuah permohonan.\nSaat mereka bertemu untuk kedua kalinya, Shen Zhi menyeretnya ke dalam bak mandi. Bibinya berinisiatif untuk memeluknya dan memohon:\n\"Tolong Nyonya, tolong cintai aku.\"\nHanya dalam dua kalimat, Shen Zhi perlahan-lahan semakin jatuh cinta pada wajah itu.","28_b/bke4o"],["Film mata-mata","谍影迷情","凌风雪",1,"74.120.70.50.103","260514",1035,294,"[Agen Berwajah Ganda×Dark Night RoseXSpy War]\n[Romansa Darah × Cinta Simbiosis di Kota Berbahaya]\n[Teks lengkap didasarkan pada karakter fiksi Republik Tiongkok.]\n[ShuangyujieX saling menyerang]\nSaat peluru menembus jantung,\nHal terakhir yang dilihat Ye Zitong adalah gigi emas dari senyuman ganas sang raja obat bius.\nSaat dia membuka matanya lagi, dia dibungkus dengan cheongsam biru yindan.\nKode morse mengalir di gramofon, ini tahun 1928.\nPisau kecantikan tajam Stasiun Jinggang terbangun.\nKarena Ye Zitong kehilangan kemampuannya untuk menjadi mata-mata, dia secara tidak sengaja memasuki kamp pelatihan militer dan bertemu serta jatuh cinta dengan Shen Huanyan...\nCinta di masa sulit itu sangat tabu, mereka saling melindungi...","14_b/bkdOE"],["Catatan tentang Penjinakan Istri oleh Nona Muda yang Dikritik Gila","疯批大小姐驯妻手札","乌欲栖",0,"18.112.122.70.117.103","260328",3411,75,"Lu Lanmeng dibunuh oleh seorang gangster dan kakinya terluka. Rumah Sakit Western merekomendasikan seorang dokter yang baru saja kembali dari Kota Hong Kong.\nKetika dia melihat orang itu untuk pertama kalinya, wanita tertua sangat marah hingga dia langsung tertawa.\n“Kamu berani tampil di hadapanku bahkan tanpa mengganti pakaianmu. \"\n\"Dr. Wen, kamu sangat berani...\"\nDihadapkan pada kecantikan yang acuh tak acuh dan dingin, wanita tertua mencoba segala cara untuk menyiksanya.\n\"Kemarilah dan sajikan aku makanan. \"\n\"Lepaskan sepatumu untukku. \"\n\"Ceritakan padaku tentang hal-hal di Kota Hong Kong pada malam hari, dan kamu bisa menambahkan sepuluh dolar ke gajimu. \"\n“Apa yang kamu lakukan berdiri begitu jauh, datanglah ke tempat tidur. \"\n\"Aku tidak akan memanfaatkanmu dengan sia-sia.","28_b/bkdv8"],["Penurunan","式微","七峪",0,"120.37.103","260321",545,54,"Kehidupan Dulu dan Sekarang (Dinasti Tang/Republik Tiongkok)\nJika aku masih mengenalmu, tidak akan sia-sia sepuluh tahun sakit hati dan mabuk cinta di Baqiao, Chang'an.","21_b/bkdpD"],["Bayangan lama muncul kembali di musim semi","旧影逢春","沐屿慕",0,"35.150.132.120.103.65","260302",1154,76,"Selir panglima perang Republik Tiongkok & fotografer modern\nShen Huaixi X Xu Nianxin\nDingin dan pendiam, lembut, cantik dan kuat di tahun-tahun sengsara (tahun atas)\nPertemuan di Republik Tiongkok, nasib dua nyawa terjerat.\nPenyamaran, godaan, perpisahan, reuni,\nMelakukan perjalanan selama seratus tahun, saya akhirnya bertemu kekasih saya lagi di depan kamera.","02_b/bkcV9"],["Zhu Langyun [Republik Tiongkok]","朱朗云[民国]","自得圆满",0,"152.120.103","260225",510,38,"Kisah hidup seorang wanita muda dari Republik Tiongkok.\n[Ketahui apa yang perlu Anda ketahui sebelum membaca]\nArtikel ini berisi uraian mendalam tentang sifat manusia.\nPengaturan nada narasi:\n1. Dunia seperti biasa, baik laki-laki maupun perempuan ada, dan interaksinya normal.\n2. Hasrat itu ibarat kain, tidak ada kekurangan nafsu antara laki-laki dan perempuan. Angin dan bulan terjerat, dan tulisannya tidak tersembunyi.\n3. Temanya bukan tentang kegembiraan, tapi tentang dunia nyata.\nSatu kalimat: Hubungan antara pelajar di Republik Tiongkok dan ratu film","25_b/bkcP1"],["Mimpi lama Nandu","南都旧梦","燊栖客",0,"54.70.103","251226",2830,103,"Pengenalan versi mudah:\n\"Tunanganku Kehilangan Kudanya\"\nLi Yungui sangat bermasalah akhir-akhir ini.\nTunangan yang dipilih keluarganya untuknya adalah pria berbakat - dia lulus dari akademi militer, masih muda dan menjanjikan, dan hanya... seorang prefek.\nTinggal di bawah satu atap, \"dia\" selalu dekat dan terkendali.\nHingga dia tiba-tiba mengetahui bahwa tunangan tampan ini sebenarnya adalah seorang gadis seperti dia!\nLi Yungui :? ? ? ? Apa yang harus saya lakukan? Sepertinya aku lebih bersemangat!\nLu Wanjun juga merasa sangat bermasalah akhir-akhir ini.\nDia menyamar sebagai laki-laki dan menggantikan kakaknya, hanya untuk menyelidiki kasus pembunuhan tersebut.\nTunangan nominal memandangnya semakin aneh, dan selalu memberinya sup aneh untuk diminum.","26_b/bkcko"],["Apa yang baru di Mingcheng","茗城新事","夭茉",1,"70.103","251105",1470,90,"Seksi Kedua Departemen Kepolisian Mingcheng akhirnya menyambut kepala seksi baru sebulan setelah kepala seksi sebelumnya dimutasi. Namun, kepala seksi yang baru bukanlah salah satu dari dua kandidat yang awalnya optimis semua orang, melainkan seorang prajurit lintas udara dari Pingcheng.\nTiba-tiba, semua orang bertanya tentang latar belakang kepala seksi baru Shen Saizhao?\n“Saya mendengar bahwa kepala bagian yang baru adalah pemimpin generasi baru di Pingcheng.”\n\"Tidak peduli seberapa kuatnya dia, dia tetap dari Pingcheng.\"\n“Hei, dia bukan dari Pingcheng. Dia adalah putri mantan gubernur He Yu.”\n“Putri Ketua He? Kenapa dia berakhir di Pingcheng?”\n\"Dikatakan ada sesuatu yang mencurigakan tentang kematian Ketua He saat itu.\"\n“Kalau begitu dia kembali sekarang?”\n\"Kenapa kamu banyak berpikir?","05_b/bkb74"],["Topeng","假面","尼可拉斯",0,"77.103","251005",281,116,"Dengan kata lain, bukan untuk mengesampingkan sejarah, tetapi menempatkannya pada level yang sama dengan fiksi, alegori, atau bahkan fantasi yang tidak terkendali... tanpa khawatir realitas sejarah atau apa yang kita anggap sebagai realitas sejarah akan merusak puisi. Seperti yang dikatakan Lukács: Pada analisis terakhir, puisi dan sejarah berjalan beriringan. Kami (atau saya) ingin menarik perhatian pembaca bahwa apa yang bisa kami ungkapkan hanyalah realitas simbolis.\n\"Anekdot Kekaisaran\" [Meksiko] Fernando Del Paso\nMenulis cerita mata-mata. Namun tampaknya hal itu tertular sesuatu selain cerita mata-mata. Atau mungkin tidak, siapa yang selalu bisa berjalan mulus, dan siapa yang tidak bisa mudah terpengaruh oleh kenyataan?\nSatu kalimat: Realitas simbolik adalah cermin yang mencerminkan kehidupan.","05_b/bkbec"],["Wanita Qing Han dan wanita tertua asing","清汉女和留洋大小姐","喻美人",0,"82.120.64.103","250830",1784,36,"Mengubah nama!\nPelajar luar negeri (menyerang) VS wanita Qing dan Han (menderita)\n(Latar belakang cerita adalah masa Republik Tiongkok, cerita tentang didikan, lambatnya popularitas, dan perbedaan usia) Pendahuluannya sebagai berikut:\nQiu Li adalah pengantin anak yang dibeli oleh keluarga Lin untuk dijadikan istri setelah anak selirnya lahir. Siapa yang tahu bahwa Tuhan tidak akan berjalan sesuai keinginannya dan dia melahirkan seorang gadis bernama Lin Jiaojiao?\nDia menjadi pembantunya untuk merawatnya. Pada musim semi tahun ketiga, selir itu hamil lagi. Ketika dia hendak melahirkan, dia meninggal dan pergi, meninggalkan satu orang mati dan dua orang mati.\nSemua orang mencercanya, dia adalah orang yang tidak menyenangkan dan merupakan takdir Kefu!","30_b/bka7Y"],["Sungai suzhou","苏州河","景咸",0,"77.120.50.103","250424",831,45,"Republik Imajiner Tiongkok/Perbedaan usia 5 tahun, seorang wanita muda yang keren dan lembut yang belajar di luar negeri/Gadis pipa yang toleran dan lemah\nJiang Zhe bertemu Xiangyi untuk pertama kalinya. Xiangyi baru berusia lima belas tahun.\nNona Jiang Liu, yang baru kembali dari belajar di luar negeri, menginjakkan kaki di Jalan Qinguan untuk pertama kalinya. Dia menghabiskan lima puluh yuan untuk seorang gadis baru yang memainkan pipa selama dua tahun.\nPaviliun Qin penuh dengan aktor, dan tamu pertama Xiangyi adalah seorang wanita. Pemiliknya mengatakan dia beruntung dan tidak perlu khawatir meninggalkan kejahatan apa pun di perutnya. Belakangan, Xiangyi berpikir bahwa jika ada cara untuk membuat Nona Jiang Liu tetap tinggal, alangkah baiknya jika memiliki anak.","24_b/bjYG6"],["Catatan Kayu Cendana","檀香记","度我",1,"103","241215",306,55,"Angin di bulan Mei bertiup ke atas bunga, dan bunga menampakkan keharumannya.\nBagaimana jika, Hua'er, Anda benar-benar mengetahui dan memahami perubahan lautan manusia?\nDia harus menundukkan kepalanya dan menangis sepenuh hati\nAngin bulan Mei bertiup di dahan-dahan pohon dan burung-burung berkicau\nBagaimana jika, wahai burung, kamu mengetahui terbit dan tenggelamnya matahari dan bulan?\nDia harus berhenti bernyanyi dan bersembunyi karena malu\nAngin di bulan Mei meniupkan awan di langit dengan warna keemasan\nBagaimana jika, Yun'er, kamu benar-benar mengetahui naik turunnya dunia manusia?\nDia harus berbalik dan meninggalkan tempat ini\nZhou Xuan 1934 \"Angin Mei\"\nSatu kalimat: Lolita, seorang wanita muda dari kota kecil di Republik Tiongkok, dan kupu-kupu pergaulan dari Shanghai","15_b/bjWDA"],["Dia tidak bisa dinikahi","她不可妻","鱼不忆99",0,"158.103","240518",1960,155,"Untuk selir kedua yang tidak disukai, Wei Yinxia direduksi menjadi pion, memenuhi pertunangannya dengan tuan muda keluarga An menggantikan saudara perempuannya yang sudah menikah.\nNamun, pada hari pertunangan, An Jing, putri angkat dari keluarga An yang telah memimpin keluarga An selama bertahun-tahun, menjadi marah, merobek kontrak pernikahan, dan mengusir saudara laki-lakinya yang tidak puas.\nDia juga memberikan peringatan: \"Seorang wanita dengan motif tersembunyi dan tidak tahu malu tidak bisa menjadi istriku, dan aku tidak akan menyambutnya di rumahku.\"","18_b/bjTEj"],["Shu Shu","殊姝","摩诃计划",0,"77.120.103","240307",426,162,"Prajurit Putri Pangeran, Prajurit Medis Gadis Desa, Dokter Ras Campuran Negara Pulau, Pekerja Intelijen Tag: Republik Tiongkok, Cinta Spesial, Drama 1,","07_b/bjSCW"],["Suara seruling memenuhi taman dengan mabuk","笛声飞扬醉游园","船角牧笛声",0,"103","231113",683,99,"Salah satunya adalah apel manja milik orang kaya dari selatan Sungai Yangtze, dan yang lainnya adalah selebriti cantik di tepi Sungai Qinhuai. Mereka seharusnya menjadi kerabat perempuan yang memiliki hak istimewa dan nyaman di rumah dan kompleks tua, tetapi mereka tidak punya pilihan selain mengikuti naik turunnya dunia, dan nasib mereka mengembara dan terlantar.\nSaling mendukung di masa sulit merupakan salah satu upaya terakhir, namun juga merupakan bentuk kelembutan yang saling memahami. Saat keadaan berubah dan keadaan menjadi tidak beres, lagu penuh kasih sayang \"Mountain Peach Red\" dengan suara seruling yang panjang menjadi kehangatan terakhir dari dunia terpencil satu sama lain.\nKetika masa-masa sulit berlalu dengan suara seruling dan waktu mengendap dengan pasir, masa muda akan bertambah tua namun keanggunan tetap ada.","b/bjQXr"],["[GL mewah] Cantik saja tak cukup, harus rajin membaca","[金粉GL]人美更要多读书","衣青箬",1,"53.103","231012",1496,68,"Yan Hui sangat yakin bahwa tragedi kehidupan sebagian besar perempuan berasal dari tidak cukup membaca buku dan tidak cukup melihat dunia.\nJadi begitu dia datang ke dunia \"Keluarga Emas Merah Muda\", reaksi pertamanya adalah:\nSaya ingin mengirim Leng Qingqiu untuk belajar!\nIni bukan sekolah khusus perempuan tempat dia belajar, yang pada dasarnya adalah sekolah pengantin, tapi sekolah tertinggi di mana dia bisa berhubungan dengan bintang-bintang zaman itu.\nUntuk mencapai tujuan ini, hal pertama yang harus dilakukan Yanhui adalah...memahami kertas ujian selama ujian.\nKarya asli \"The Golden Family\" ditulis oleh seorang penggemar, ini adalah karya asli, bukan serial TV!\nSatu kalimat: Jika kamu mencintainya, pergilah ke sekolah bersamanya","b/bjQAR"],["Pengusir setan dan Pacar Zombi","赶尸人与僵尸女友","南方汤圆",0,"77.120.70.50.103","230703",1374,236,"Pemburu mayat yang tidak memahami emosi manusia x zombie tua yang bengkok\nLatar belakang Republik Tiongkok, tapi tentu saja DIA, saya janji\nArtikel yang diterima sebelumnya: Naihe di Jembatan Naihe\nXin Xiaogu, seorang pengejar mayat yang tidak memiliki ayah atau ibu, hanya ingin mengejar mayat dengan imbalan sejumlah uang anggur.\nTapi dia tidak ingin zombie berusia seribu tahun bergabung ke dalam tim mayatnya. Bukankah ini menindas anak-anak?\nMenindas anak-anak? Zombi tua itu hanya ingin melihat anak itu menangis dan membuat buah pir bermekaran hujan.\nIni bukan ide yang buruk, bukan?\nNamun pemburu mayat ini tidak mudah di-bully, wajahnya selalu dingin","b/bjP1I"],["Peristiwa masa lalu di Shanghai dan musim panas","沪夏往事","是辞",1,"120.103","230312",4736,95,"Musim panas tahun ke-25 Republik Tiongkok sangat panas dan panas, dan musim panas tahun ke-26 Republik Tiongkok sangat dingin. Dia memberinya cermin tangan bertatahkan mutiara, dan dia membawa sweter wolnya yang belum selesai untuk bepergian ke Asia Tenggara dan memimpikan sebuah pulau terpencil.\nSatu kalimat: Saya berharap Shanghai dan musim panas akan berlangsung lama dan panjang.","b/bjNJr"],["Nona Mu dan Canary","穆小姐与金丝雀","靳安",0,"77.120.122.103","220616",1414,176,"Pada tahun ke-20 Republik Tiongkok, putri tertua dari keluarga Mu kembali ke Tiongkok setelah menyelesaikan studinya, bertekad untuk mengukir namanya di bidang medis. Namun, pada hari pertama setelah kembali ke Tiongkok, dia diberi perintah berdasarkan takhayul feodal: dekatlah dengan wanita dan selamatkan hidupmu.\nNona Mu, yang percaya pada sains, mendengus dingin, mengenakan pakaian pria dengan tegas, dan pergi ke Changsantangzi bersama teman-temannya, lalu... dia bertemu dengan burung kenari profesional?\nBai Yan (senyum palsu profesional): Kualitas profesional Tuan Changsantangzi meliputi makan, minum, dan menari. Dia bisa berbicara, tertawa, dan menggoda. Dia juga bisa memasak bila diperlukan. Pelayanan seperti apa yang Nona Mu butuhkan?","b/bjLw9"],["Seharusnya tidak ada kebencian","不应有恨","来者不拒",1,"103","220614",452,168,"Bai Yuan, penyanyi terkenal dari Sichuan dan Chongqing, menjadi yatim piatu ketika dia masih kecil. Dia memasuki industri menyanyi hanya untuk mencari nafkah. Karena kulitnya bagus, dia dibeli oleh panglima perang ketika dia berumur lima belas tahun dan menjadi selir. Setelah jatuhnya Tiongkok Timur Laut, ia jatuh ke tangan Jepang. Akhirnya, dia bertemu dengan orang baik. Dia bertemu Zhou Mei pada saat kritis ketika dia sangat kecewa dengan laki-laki dan tidak lagi memiliki ekspektasi terhadap suatu hubungan, yang membuka kisah yang lebih tragis dalam pusaran sejarah Republik Tiongkok.\nSeorang wanita dengan pikiran yang dewasa, sifat menyakiti diri sendiri yang kuat, romansa yang mendalam, cinta yang terkendali, kurus, gila dan kuat, genit, penuh nafsu dan kejam, begitu menawan.","b/bjLvv"],["Bunga sakura malam","夜樱","妲婴",0,"120.158.103","220425",577,69,"Pada tahun ke-N Republik Tiongkok, Zhao Xi'an, yang selama ini tinggal di Inggris, kembali ke Shanghai. Urusan keluarganya telah berubah, banyak hal serta orang-orang telah berubah.\nAyahnya meninggal secara tidak terduga. Untuk mengetahui kebenaran dan membalas dendam, dia\nBerpegang teguh pada taipan bisnis Ji Zeyu, dia bertemu selir keduanya Shen Qingrui.\nKekasih lamanya di Inggris, Monica, yang mengikutinya ke Shanghai, adalah putri Konsul Jenderal Inggris.","b/bjKKf"],["Film Republik Tiongkok","民国戏影","蒙娜丽龟a",0,"120.103","220420",341,62,"Jiang Wan Wan bertemu Gu Qingying lagi di Teater Baihua yang sudah rusak.\nItu adalah Nona Gu San yang terkenal dari Peiping. Di bawah lampu asing yang setengah gelap di ruang sayap, dia mengusap pemerah pipi merah di bibir Jiang Wanwan dan bertanya, \"Aku akan mendukungmu, dan kamu dapat mengikutiku mulai sekarang. Bagaimana dengan itu?\"\nSejak saat itu, mereka bermain dan bernyanyi setiap malam.\n“Itulah panggung yang dibangun oleh mimpi-mimpi lama, menyanyikan opera yang telah berlangsung bertahun-tahun.”\nKiat:\n①Latar belakangnya adalah Republik Tiongkok tetapi tidak melibatkan sejarah dan tidak memiliki prototipe.\n②Baji itu adalah kilas balik. 1v1, HE, perbedaan usia enam tahun.\nSatu kalimat: Tsing Yi Kecil & Wanita Kaya","b/bjKEM"],["Kunci mawar","玫瑰锁","弄酒",0,"120.103","210521",4372,126,"Artikel ini \"Bayangkan Republik Tiongkok\"\nKeluarganya disita, dan wanita muda tercinta berubah menjadi orang malang dalam semalam.\nSecara kebetulan, saya memasuki ruang dansa\nKeindahan di ruang nyanyian dan dansa semuanya seindah bunga, bisa menyanyi dan menari, serta anggun.\nTapi siapa sangka kalau dia diam-diam jatuh cinta pada ibu penari itu?\nWanita yang selalu mengenakan cheongsam yang menonjol, dan setiap gerakan yang dilakukannya menawan, malas, dan tegas.\nWanita ini sangat menyebalkan sehingga dia selalu menarik perhatiannya.\nHei, wanita ini masih dekat dengan penyanyi\nBukankah dia menyukai penyanyi itu?\nYa, ya, dia sangat menyukai penyanyi itu. Dia, Hua Manyi, sebenarnya... tidak mendapat kesempatan QAQ\npenuh kebencian!","pm/h3o8"],["Qiushui Yiren","秋水伊人","鱼不忆",1,"120.158.103","210414",2531,75,"Rasanya sangat manis bila manis, dan sangat pahit bila pahit. Cocok untuk mereka yang bisa mentolerir gula.\nBos wanita An yang mengejutkan VS penggoda dan putri palsu Yu\nDia menganggapnya sebagai harta karun, tetapi dia harus memarahinya, mempermalukannya, dan mendorongnya menjauh\nDia sangat mencintainya, tetapi dia harus berbohong padanya, menghancurkannya, dan menyakitinya\n\"Aku benar-benar ingin membuka tempat ini untuk melihat apakah kamu punya hati!\"\n“A Jing, kamu kejam sekali. Hanya salahmu kalau aku kejam duluan.”\nJika konspirasi gagal, cinta tidak akan pernah kembali. Saat perang pecah, kami benci harus berpisah, namun akhirnya kami bertemu lagi.\nYu: Bisakah kamu menginap malam ini?\nAn: Ya, ya, tapi saya khawatir Anda tidak akan sanggup menanggungnya.","pm/h2Ok"],["Stoples obat dan wanita dokternya","药罐子和她的医生小姐","三月春光不老",1,"54.120.122.103.65","200330",10499,243,"# Republik Tiongkok/Kampus/Cinta Rahasia/Pertumbuhan/Artikel Manis#\nPada tahun-tahun yang penuh gejolak, pada malam ketika tuan muda Chuncheng dipaksa menikahi istri barunya, kota Fengyang dihancurkan dan para bandit memanfaatkan kekacauan tersebut untuk mencuri pengantin wanita.\nChun Cheng menggunakan hasratnya untuk melindungi istri tercintanya ke luar kota dengan pisau, namun sayangnya dia terluka parah dan meninggal. Bangun - terlahir kembali sebagai tuan muda Republik Tiongkok yang menyamar sebagai laki-laki dan memegang toples obat sepanjang hari.\nZhixiu pingsan karena kesedihan. Saat dia membuka matanya, dia sudah berada di Republik Tiongkok. Identitasnya adalah seorang wanita bangsawan yang keluarganya mengalami kemunduran dan dikelilingi oleh harimau dan serigala.","hzuo"],["Saya makan kue istri pada hari kelima belas setiap bulan","我每月十五会吃老婆饼","墨罗折卿",1,"122.123.103","191125",5620,188,"[Nama aslinya Sensitif, tambahkan kata \"kue\" agar gambarnya terlihat seperti perempuan, dan kue istri benar-benar punya istri]\nAku, Yue Ji, seorang vampir, memiliki sifat liar (ao) delirium (jiao) dan sulit diatur (bie) (niu). Saya terutama menyukai darah dan keindahan.\nTiga tahun lalu saya menyelamatkan seorang wanita dan merawatnya siang dan malam.\nMeski dia tidak mengatakan apa pun, aku tahu wanita itu pasti membenciku.\nTapi kenapa, dia tidak bisa menahan diri.\nNamun, setelah terluka parah, yayasan saya tercabut, dan keturunan vampir wanita generasi pertama hampir punah.\nDan dia berubah menjadi roti susu berumur delapan atau sembilan tahun.\nDi bawah cahaya api, aku melihat wanita dengan wajah gembira.","hypM"],["Nasib Republik Tiongkok adalah Anda","民国之缘来是你","李叙",1,"120.103","191026",11217,237,"Penyihir wanita yang selalu berubah yang terkadang menawan, terkadang ceria, dan terkadang berdarah dingin VS pria kampus dengan IQ dan EQ tinggi yang terkadang offline.\nHou Shuyi dinikahkan (dijual) ke keluarga Zheng oleh ayahnya dengan syarat hadiah pertunangan yang tinggi untuk merayakan pernikahan putri kedua keluarga Zheng. Pada hari pernikahan, putri kedua dari keluarga Zheng terbangun dan melarikan diri dari pernikahan tersebut. Keduanya bertemu di tempat yang berbeda dan saling mengenal, dan mereka berselisih satu demi satu...\nKe mana mereka berdua akan pergi setelah jatuh dari kudanya? Silakan baca teksnya~\nAda semacam kuda tumbang, yang disebut lengah, yang membuat orang merasa patah hati dan ragu-ragu dalam menjalani hidup.","hxGG"],["Nona muda Republik Tiongkok","民国小姐姐","little橙汁",0,"120.103","190706",9228,30,"Seorang pria wanita datang ke keluarga Ye\nMengenakan jas wanita\nSejak saat itu, Nona Ye mengganti cheongsamnya dan mengabdikan dirinya pada gaun.\nArtikel ini fiktif\n(Aku berjanji itu manis, sungguh, percayalah!)","hwCl"],["Chengxi [zaman modern]","城西[近代]","子车赋",0,"120.103.65","190224",1369,15,"Sebuah ide yang didapat dari bermimpi tentang cinta yang hilang","huce"],["Dua Gelang","双镯记","尼可拉斯",0,"165.103","181129",4732,270,"Berjalan melalui Shanghai tua yang makmur dan indah, melalui kota Chongqing yang ditembakkan artileri, cinta dan benci terjerat, benar dan salah sulit untuk dinilai, hidup dan mati saling mengikuti, dan dunia sudah dekat. Di arus deras zaman yang hebat, manusia tidak lebih dari lalat capung dan semut. Namun meski begitu, yang kita miliki hanyalah kemampuan mencintai, sehingga kita hanya bisa berpegang erat-erat, pada cinta yang berubah menjadi ketiadaan dalam sekejap.\n[Buka di sini dan minta ulasan panjang~]","hrXD"],["Tiga puluh tiga tahun Republik Tiongkok","民国三十三年","青执为枳",0,"120.103","180304",3196,11,"Pada tahun 1944, ahli bedah Song Shimiao memasukkan tahun ini secara tidak sengaja; pada tahun ke-33 Republik Tiongkok, Jiang Zhouge berhasil menyelamatkan seorang dokter dari zaman modern.\nDi Dinasti Song, Miao berhasil meninggalkan kehidupan lajangnya sebelum dia berusia tiga puluh empat tahun; Jiang Zhouge tinggal di Tengchong ketika dia berumur tiga puluh empat tahun.","24615"]];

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
const GS: number[] = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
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
