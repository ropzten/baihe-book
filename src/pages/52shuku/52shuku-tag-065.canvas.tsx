import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Cerita era lampau";
const SUMMARY = "Rak tag Cerita era lampau katalog novel GL 52shuku: 42 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Cerita era lampau";
const SUB = "42 novel · tag Cerita era lampau · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":true},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Aku ingin meraih bintang-bintang [80]","我欲摘星[八零]","空青宿雪",1,"120.11.24.50.65","261115",1703,233,"Chen Wei yang sempat disebut menyebalkan selama lebih dari sepuluh tahun, akhirnya berhasil menjadi orang terkaya di Xiaonan. Dia tiba-tiba meninggal dalam beberapa hari.\nKetika dia membuka matanya lagi, dia menemukan bahwa dia kembali ke tahun 1980-an.\nSaat itu, keluarganya berdinding kosong dan kantongnya lebih bersih dari wajahnya.\nSaat ini, kekasih masa kecil Cen Xing sedang melambaikan tangannya dan memohon dengan genit:\n“Ah Ma, bisakah kamu membawaku ke Yangcheng bersamamu?”\nDi kehidupan sebelumnya, Chen Hui meninggalkan Cen Xing di kampung halamannya.\nDua tahun kemudian, Cen Xing terpaksa menikah. Setelah menikah, dia dipukuli, dimarahi dan disiksa oleh istrinya. Dalam beberapa tahun, cintanya menghilang.\nSehari setelah mengetahui kematiannya, Chen Mao menerima surat.","15_b/bkfUn"],["Kelembaban","湿情","夏岚馨",0,"120.65","260817",1458,54,"Xia Lanxin, perempuan, lahir pada tahun 1970-an. Sarjana Psikologi. Dia adalah anggota Asosiasi Penulis Provinsi Hainan. Dia mulai menulis novel pada tahun 2000 dan menerbitkan novel di majalah seperti \"Kota Bunga\", \"Qingming\", \"Sastra SAR\", dan \"Karya\". Karya utamanya antara lain novel \"The Age of Flood\", \"Jubilant Fire and Tired Ashes\", \"Nobody Interprets Love\", \"The Flying Woman\", dll. Diantaranya, \"The Age of Flood\" dicetak ulang oleh banyak surat kabar luar negeri seperti \"Overseas Chinese News\" Amerika, dan \"The Flying Woman\" dimasukkan dalam \"Karya Sastra Pilihan untuk Peringatan 15 Tahun Berdirinya Provinsi Hainan\". Dia telah menerbitkan novel \"Purple Light District\" dan \"Guangzhou, I Abandoned Love\".","17_b/bkeFS"],["[Red Mansion] Mesin Uap yang Merusak","[红楼] 大明蒸汽机","雪径寻簪",0,"141.143.117.65","260618",951,28,"Daiyu melakukan perjalanan melintasi waktu, memasuki era Chongzhen, dengan mesin uap yang menderu-deru serta menurunnya gunung dan sungai.\nShi Xiangyun yang heroik dan murah hati terbaring mabuk di bengkel yang penuh dengan gambar dan bagian.\n\"Chongzhen, jangan gantung diri, aku di sini dengan mesin uap\"\n\"Rencana Penaklukan dan Transformasi Sister Lin\"\n\"Steampunk Merusak\"\n\"Peta Uap Jinling\"\nKolom: Red Mansion, fiksi penggemar seni bela diri.\nSatu kalimat: Daiyu memakai mesin uap buatan tahun Chongzhen","18_b/bkejS"],["Penjahat·Istri yang Terberkati","恶棍·福妻","火丁灯",0,"11.135.138.117.65","260604",7102,137,"1. Artikel ini adalah artikel Lily. Pahlawan tersebut secara fisik melakukan perjalanan melintasi waktu dan menyamar sebagai seorang pria.\n2. Artikel ini adalah artikel Lily!\n3. Artikel ini adalah artikel Lily!\nLi Fusheng secara fisik melakukan perjalanan ke tahun 1960-an dan secara tidak sengaja mengambil alih identitas penjahat Li Fusheng.\nPenjahat ini melakukan segala macam kejahatan, termasuk menindas seorang wanita berusia delapan puluh tahun, merampok seorang anak berusia tiga tahun, dan secara paksa menikahi seorang wanita muda terpelajar dari pedesaan.\nPada malam pernikahan, melihat Xu Ziying, seorang wanita muda terpelajar yang berbicara dingin kepadanya, Li Fusheng palsu yang dipaksa menikah tampak bingung.\nSatu kalimat: Rutinitas sehari-hari seorang penjahat untuk melindungi istrinya","04_b/bkea9"],["Dia adalah bulan yang cerah","她为明月","空青宿雪",1,"11.122.135.139.65","260603",4224,344,"Ji Baiqing bekerja lembur sepanjang malam dan akhirnya meninggal mendadak. Ketika dia membuka matanya lagi, dia menemukan bahwa dia telah berubah menjadi... seorang pejalan kaki dari novel kuno.\nMantan pekerja sederhana ini bersumpah bahwa dia tidak akan pernah berguling lagi, apalagi mengayun!\nNamun ketika plot dari buku aslinya secara resmi dimulai dan dia melihat protagonis wanita yang kejam dalam teks aslinya diasingkan dan tidak berdaya serta menjadi sasaran pemuda terpelajar lainnya, tinjunya mengeras.\nMengapa kamu berpose? Bantu dia berdiri. Untuk membesarkan kecantikan yang luar biasa, dia masih bisa berguling!\nMenghadapi kecantikan yang menawan, Ji Baiqing menunjukkan perhatian yang besar setiap hari dan menyapanya terlepas dari penolakannya.\nSi cantik haus akan daging, belilah!","03_b/bkdZ7"],["Holly","冬青","一澄",1,"18.64.65","260519",1955,41,"Ketika dia masih sangat muda, dia bermimpi memiliki rumah yang kecil dan stabil, di mana seseorang dapat makan dan berjalan bersamanya, tidak peduli apakah dia memiliki anak atau tidak. Mereka dapat melakukan hal-hal yang mereka minati bersama-sama, atau mereka dapat melakukan hal-hal yang mereka minati secara individu. Dia bisa sibuk di rumah kecil ini setiap hari, memasak, membersihkan, apa pun. Ketika dia sudah lama melupakan keinginannya ini, keinginannya menjadi kenyataan, dengan cara yang tidak pernah dia bayangkan. Ternyata kamu tidak perlu berharap pada bintang jatuh, keinginanmu bisa terkabul.\n2. Ini bukan pembersihan ganda. Umumnya lebih hangat setiap hari, dengan banyak kehidupan sehari-hari bercampur dengan sedikit kecelakaan.\nSatu kalimat: Instruktur wanita sekolah mengemudi","19_b/bkdQZ"],["Terbangun pada tahun 1990-an dan taklukkan saudari tetangga","穿到90年代攻略邻家姐姐","三春黛",0,"11.120.141.64.65","260518",3352,62,"Sastra daerah timur laut tentang gadis sekolah anak anjing lucu yang lelah dengan dunia x saudara perempuan ibu tipe pemancing yang lembut\nYu Wanlin, siswa berprestasi di tahun terakhir sekolah menengahnya pada tahun 2026.\nLeng Dongxiang, pemilik Rumah Pangsit Dongxiang pada tahun 1996.\nSebuah kecelakaan menyebabkan Yu Wanlin melakukan perjalanan kembali ke masa 30 tahun yang lalu. Dia berjalan menuju cahaya hangat dari restoran pangsit dan menatap wanita di depannya yang tampak seperti baru saja keluar dari pemotretan. Dia sedang memegang seekor kucing oranye di tangannya: \"Kakak, apakah kamu ingin menerima saudara perempuan Yu atau saudara perempuan kucing ini?\"\nBelakangan, Yu Wanlin menjadi sering berkunjung ke restoran pangsit.","18_b/bkdQ1"],["Bayangan lama muncul kembali di musim semi","旧影逢春","沐屿慕",0,"35.150.132.120.103.65","260302",1154,76,"Selir panglima perang Republik Tiongkok & fotografer modern\nShen Huaixi X Xu Nianxin\nDingin dan pendiam, lembut, cantik dan kuat di tahun-tahun sengsara (tahun atas)\nPertemuan di Republik Tiongkok, nasib dua nyawa terjerat.\nPenyamaran, godaan, perpisahan, reuni,\nMelakukan perjalanan selama seratus tahun, saya akhirnya bertemu kekasih saya lagi di depan kamera.","02_b/bkcV9"],["Bepergian ke dalam novel sejarah dan secara tidak sengaja menandai peran pendukung wanita yang kejam","穿进年代文意外标记恶毒女配","一口星齐五",0,"11.2.122.55.139.65","260302",4196,94,"Teksnya sudah selesai. Kue ini penuh dengan gula dan dimaniskan dengan madu. Para istri dipersilakan untuk mencobanya! Ada juga bonus blind box yang dijatuhkan, jangan sampai ketinggalan jika lewat~\nLi Yan, yang melakukan perjalanan selama bertahun-tahun, suatu hari tiba-tiba menyelamatkan seorang wanita asing di pinggir jalan.\nWanita itu acak-acakan, wajahnya memerah, dan dia memancarkan aroma aneh yang belum pernah dicium Li Yan sebelumnya.\nDia dikendalikan oleh aromanya, dan pikirannya bingung dan dia melakukan berbagai operasi pada wanita itu sesuai dengan kebutuhannya.\nKetika dia bangun lagi, Li Yan menemukan bahwa seluruh dunia telah berubah. Dia menjadi alfa, wanita aneh itu menjadi omega, dan perilaku yang baru saja dia lakukan disebut \"menandai\"\nLi Yan kaget","02_b/bkcUX"],["Dutouliu","渡头柳","芜芗",0,"82.102.120.75.65","251228",1110,103,"\"Aku masih belum mengerti, jadi aku memutuskan untuk keluar dari definisi duniawi dan hanya fokus pada kenyataan bahwa aku mencintaimu.\"\nBintang wanita tipe kucing ganas dengan lidah malas × guru bahasa Mandarin sekolah menengah yang lucu, berjiwa bebas, dan setia\nRutinitas harian yang manis untuk dua orang yang menenangkan, menyembuhkan, hangat dan menarik. Latih setiap ide mendadak dalam hidup, bertukar pikiran dan menganalisis makna cinta dan kehidupan, dan ungkapkan semua pikiran di hati Anda secara langsung. Mereka adalah kekasih yang paling jujur ​​dan tulus.\nSatu kalimat: Temukan tanda yang tak terhapuskan dalam hidup ini","28_b/bkclx"],["Reinkarnasi","轮回","吉福王",0,"154.37.120.70.65","251228",920,194,"\"Aneh, aneh, aneh, cucu menikah dengan nenek, babi dan domba duduk di meja, enam orang tua memasak di panci\"\nSetelah ribuan tahun, jiwa-jiwa tua yang mengembara bertemu kembali\nDunia terus berziarah, tapi kau dan aku berciuman diam-diam di balik hiruk pikuk\nBerbagi karma, reinkarnasi dimulai...\nSatu kalimat: Melarikan diri dari reinkarnasi","28_b/bkclw"],["Gadis Bunga Persik dan Camellia Putihnya","桃花妹和她的白山茶","想吃猪蹄",0,"115.37.139.65","251225",1121,34,"\"Ding! Selamat kepada tuan rumah karena telah mengikat sistem perjalanan buku. Tujuan misinya adalah untuk menyelamatkan dunia bermasalah yang akan segera runtuh! Pengingat sistem: Jangan menelepon saya jika Anda tidak ada pekerjaan. Tidak ada gunanya menelepon saya jika ada yang harus Anda lakukan! \"\nNie Yi melihat perintah sistem, dengan seteguk darah tua tersangkut di tenggorokannya - orang lain di buku itu adalah putri atau wanita bangsawan. Kenapa tiba gilirannya menjadi peran pendukung wanita umpan meriam di era yang dilanda perang?\nYang lebih keterlaluan lagi adalah sistem omong kosong ini hanya bisa mengatakan:\nTolong! Hidupku juga menyedihkan. Tidak mudah untuk membuatmu tetap hidup!\nPada tahun-tahun terakhir Dinasti Zhong, para pangeran terpecah dan wabah merajalela.","25_b/bkcjk"],["Kisah Toko Kertas Gu","古氏纸扎铺的故事","颜少安",1,"122.65","251026",1398,50,"Saat fajar, Gu Fusheng membuka pintu untuk bisnis.\nSeorang bayi ditinggalkan di depan pintu toko penindih kertas dan dasi di Nanping.\nGu Zhiyao yang baik hati memulai perjalanan hidupnya.\nTulisan imajiner.","26_b/bkbzo"],["Aku mencintaimu, kisah keluarga yang hilang, Guoguo","爱你败家记果果篇","月轮虚无",1,"135.141.117.65","250531",1110,67,"Xia Guo, yang tertipu oleh sistem, terpaksa menyelamatkan seorang gadis yang menjadi miliknya, dan dengan demikian memulai perjalanan mengejar cinta yang mengorbankan segalanya.\nXia Guo: \"Mengapa saya harus membiarkan dia membuang uang yang saya peroleh dan membuat keributan? \"\nSistem: \"Karena dia adalah calon istrimu. . \"\nXia Guo: \"Saya tidak mengakuinya! \"\nSistem: \"Tuan rumah memiliki keinginan yang kuat untuk melawan, terimalah hukumannya! \"\nMo Shouxin bertanya dengan prihatin: \"Apa yang kamu lakukan di kehidupan terakhirmu sehingga kamu selalu tersambar petir? \"\nHubungan ini diharapkan oleh kerabat! Xia Ye: \"Putri, jika ada yang menginginkanmu seperti ini, patuhi saja! \"","31_b/bjZoz"],["Setelah dijemput oleh pemandu kelas S yang terlahir kembali","被重生的S级向导捡走后","冰激凌企鹅",1,"77.66.42.138.65","250524",3024,101,"Yan Xunzhi, yang lahir di era bawah tanah, adalah orang biasa dan rata-rata dalam segala hal. Keinginan seumur hidupnya adalah menjadi ikan asin dan menghabiskan hidupnya dengan damai.\nTanpa diduga, pertandingan spiritual itu menjadi blockbuster, dan tautan numerik super tinggi dikaitkan dengan pemandu kelas S Kong Wei.\nXianyu tertegun dan meraih tanah dengan kepalanya, \"Tidak!\"\nMencocokkan panduan level S berarti level misi di lapangan meningkat dan kesulitannya meningkat pesat. Tapi dia tidak punya ambisi, dia hanya ingin hidup damai sampai dia pensiun...\nUntungnya, meskipun pemandu kelas S tampak cuek, dia sepertinya mendambakan kecantikannya, merawatnya dengan baik, dan memiliki keterampilan tingkat tinggi, sehingga hidupnya sebenarnya manis.","24_b/bjZjv"],["Lianxiang tidak tahan dengan ayah angkatku, jadi aku membawa ibu angkatku dan kabur dari rumah","怜香伴之看不惯义父，我带义母离家出走","缁衣小山人",1,"64.65","241215",846,102,"Saat bertemu dengannya, Jian Yuhua merasa kasihan padanya, menyayanginya, dan memberinya nama baru, Chang Huan.\nChang Huan, saya harap Anda tidak ingin bersedih, menjadi tunawisma, dan menjadi tunawisma. Saya hanya ingin bahagia.\nGunakan senyuman cerah yang mekar sepanjang waktu untuk melawan dingin dan penderitaan di dunia ini.\nSejak saat itu, Chang Huan hanya punya ruang untuknya.\nDalam asap masa-masa sulit, di rumah yang gelap,\nMeski mereka menemani siang dan malam, mereka terjebak dalam identitas masing-masing.\nMulai sekarang, kita sudah sedekat akhir dunia, dan persahabatan sulit diungkapkan di hati kita.\nKetika mereka akhirnya melepaskan diri dari kurungan dan bergegas menuju kebebasan,\nDia berkata: Tunggu sampai aku dewasa.\nDan dia berkata: Aku menunggumu.","15_b/bjWDC"],["Tongkat emas dan mawar liar","金手杖与野蔷薇","北上是你",1,"77.131.122.65","241026",891,137,"Bos cacat yang sangat protektif & Wild Rose yang lemah dan egois (perbedaan 9 tahun)\n(Seorang wanita menyamar sebagai laki-laki dan disukai oleh saudara perempuannya yang berkuasa. Latar Belakang: Hong Kong pada tahun 1970-an dan 1980-an)\nUntuk menaikkan biaya sekolah, Yunran mencari pekerjaan paruh waktu di belakang layar dengan gaji tinggi. Dia pikir dia bisa lolos dengan bersikap rendah hati, tapi tiba-tiba dia berakhir di penjara karena reputasinya yang baik.\nDalam keputusasaan, dia meminjam nama bos yang dihormati semua orang.\n\"Saya orangnya Jiang Mu Sheng!\"\nBelakangan, berkah dan kesialan keluar dari mulutnya, dan dia benar-benar menjadi pribadi Jiang Musheng.","26_b/bjVDI"],["Terdegradasi ke dunia manusia","偶谪红尘道","我在找我的铁铲",1,"132.65","240526",920,323,"Pada tahun 1924, Tang Jiang secara tidak sengaja menjadi calon selir Tuan Jin saat sedang mencari pekerjaan, dan bertemu dengan Song Yin, yang juga merupakan calon selir.","26_b/bjTLz"],["Panduan menjadi kaya sambil berbaring","躺平赘a暴富指南","御川不洗手",1,"2.169.179.135.123.139.65","240421",11354,320,"abo/era/bertani untuk menghasilkan uang/memiliki anak\nGadis peretas jenius Luo Hetu menjadi manusia perkakas dan umpan meriam setelah membaca buku tersebut.\nDalam buku tersebut, dia adalah saingan cinta dari protagonis laki-laki dan kekasih masa kecil dari protagonis perempuan. Karena dia sangat mencintai protagonis perempuan, dia membantu protagonis laki-laki dalam serangan balik atas permintaan protagonis perempuan. Dia melakukan semua pekerjaan kotor. Pada akhirnya, sang protagonis laki-laki membangun kerajaan bisnis. Dia meninggal di penjara untuk memenuhi keinginan protagonis pria.\nLuohe Tu: Kenapa repot-repot?\nDia menolak protagonis laki-laki dan protagonis perempuan yang datang kepadanya, dan mengungkapkan berkahnya yang dalam dan tulus atas hubungan mereka.","21_b/bjTt9"],["Perceraian (GL)","离婚(GL)","Fox胡杨",0,"120.122.65","240417",999,81,"Di usia pernikahan sesama jenis, Anda dan saya bercerai\nJika aku jatuh cinta lagi, aku tidak akan menikahimu kecuali aku menikahimu.\nSatu kalimat: Aku tidak akan menikahimu kecuali aku melakukannya.","17_b/bjTpW"],["Bulan yang indah","姣姣明月","楹袖",1,"36.65","230427",2528,97,"Dalam kehidupan sebelumnya, Song Jiaojiao pergi ke pedesaan di Desa Laoya.\nBahu tidak dapat memikulnya, tangan tidak dapat mengangkatnya,\nDia hampir diintimidasi oleh para gangster di desa.\nBidan Liu Mi-lah yang menyelamatkannya.\nLiu Mi tidak memiliki ayah atau ibu dan tinggal di gubuk jerami yang kumuh.\nSong Jiaojiao tinggal dan makan setiap hari, mengatakan bahwa dia akan tinggal bersama Liu Mi di Desa Laoya selama sisa hidupnya.\nLiu Mi: \"Saya akan bertunangan. Saya tidak akan pernah menyukai seorang wanita seumur hidup saya.\"\nSong Jiaojiao kembali ke kota dengan marah. Liu Mi berpikir dia akan menjalani kehidupan yang baik mulai sekarang.\nNamun dia tidak menyangka Song Jiaojiao dipaksa oleh ibu tirinya dan saudara tirinya untuk menikah dengan seorang duda tua.","b/bjO0X"],["Biarkan aku mengejarmu saja","换我追你好了","荔野",0,"1.65","230424",1576,18,"[Kehidupan ganda/bacaan sebelum tidur/esai pendek gratis/orang pertama]\nPada malam ketika dia benar-benar kehilangan Xu Yanjia, Chili menangis dan menonton video pernikahan mereka berulang kali.\nKetika dia bangun lagi, dia kembali ke masa SMA, sebelum mereka saling mengenal.\nChili menempuh jalannya sendiri dan dipindahkan ke sekolah menengah Xu Yanjia, di mana dia bertemu dengan Xu Yanjia, yang masih sombong dan menderita chuunibyou.\n\"Hei, kurcaci kecil, kamu menghalangi jalanku. Tahukah kamu siapa aku?\"\nMelihat wajah muda, familiar dan galak ini, mata Chili memerah dan senyuman muncul di sudut mulutnya: Kali ini, biarkan aku mengejarmu.\n25.10.2022\nSatu kalimat: Kue yang terlahir kembali.","b/bjOy9"],["Di era apa sekarang?","都什么年代了啊","七小皇叔",1,"65","230104",13146,187,"\"Dia berada di malam yang gelap, memikirkan tentang musim semi.\"\nPeng Yanzhi adalah kupu-kupu yang terkenal di dalam lingkaran, dengan segala jenis \"gelombang\".\nJi Mingcheng tidak terlalu tahan dengannya.\nJi Mingcheng adalah kader veteran yang terkenal di kalangan, dengan segala jenis \"negara\".\nPeng Yanzhi tidak terlalu tahan dengannya.\nSuatu hari, putri straight Peng Yanzhi minum terlalu banyak dan mencium putri straight Ji Mingcheng.\nSerang satu sama lain.\nPeringatan bagi wanita heteroseksual untuk putus (artinya punya mantan pacar).\nAda peringatan kesalahpahaman di tahap awal.\nPeringatan karakter tidak sempurna.\nBukan peringatan \"ganda*\".","b/bjNml"],["Ada yang salah dengan monster kecil yang kuambil","我捡到的小怪物不对劲","牛肉月饼好难吃",1,"66.64.96.65","220702",1713,174,"Ketika Mu Yufeng membuka matanya, dia menyadari bahwa dua ratus tahun telah berlalu. Dia lahir di masa keemasan ledakan teknologi dan merindukan era cyberpunk yang kacau balau. Sepertinya... dia telah melaju cepat ke ujung gurun.\nUntungnya, dia masih hidup, dan kabin hibernasinya hangat dan nyaman.\nKecuali...energinya hampir habis dan institutnya kosong.\nUntuk bertahan hidup, dia harus pergi keluar.\nDi darat, zombie mengamuk dan bahaya berlimpah. Mu Yufeng hendak memulai perjalanan dengan tangan kosong.\nOh tidak, ini bukan hanya tangan kosong. Bukankah ada pedang suci fisik (linggis) di kabin yang tidak aktif?\nOke, bukankah itu hanya mengayunkan palu godam?","b/bjL7l"],["Membalikkan cinta","逆爱","花野狸",1,"65","220301",3140,152,"90an, DIA, 1V1","b/h7BU"],["Sepuluh tahun pengalaman antara ibu bayi saya dan selebriti wanita","我小妈和女明星的十年事","吃椰子灰",0,"120.65","210907",1706,7,"Ibu saya berkata, \"Jiaojiao, ada orang yang menyukai laki-laki dan ada yang menyukai wanita. Ini adalah hal yang normal karena ada orang yang menyukai kacapiring dan ada yang menyukai mawar.\"\nHan Jiaojiao memiliki seorang ibu kecil yang dikenal sebagai bunga di Desa Laotai. Orang pintar dan pandai juga cantik, dan semua orang akan memujinya saat melihatnya. Tapi saya tidak suka pria yang agresif, dan mereka adalah bunga sekaligus tuan.\nHan Jiaojiao sangat mengagumi ibu kecilnya. Suatu hari dia mengetahui bahwa ibu kecilnya menyukai bintang wanita di TV.\nHan sudah berakal sehat sejak dia masih kecil. Anak ini pintar dan Jiaojiao mulai membantu ibu kecilnya mengejar istrinya!\nAku tidak bisa menahannya sedikit pun.","pm/h5pS"],["Angin selatan bertiup","南风吹","陈橡",1,"158.65","210817",3760,156,"Gerakan pada tahun 1970an mengubah nasib banyak orang. Beberapa orang menjauh dari kampung halaman, anggota keluarga, dan orang-orang yang mereka cintai; beberapa orang pergi ke ladang dan menemui takdir seumur hidup mereka.\nChen Xi, yang pergi ke pedesaan bersama orang tuanya untuk bergabung dengan sebuah tim, bertemu Li Miaotong (Li Erya), seorang gadis seumuran dengannya di Songtun. The two girls went to and from school together, picked up manure to feed chickens, and watched the sunset together... Emotions beyond friendship vaguely emerged between the young girls.\nAnd with the return to the city from the countryside, the resumption of the college entrance examination, and the encounters between the two people, some became wives and mothers, while others traveled far away.","pm/h5cq"],["Gadis gila","疯丫头","fly文",0,"139.65","210727",4884,50,"Gadis pedesaan x remaja putri terpelajar yang mengantri\nSu Mingge membaca buku itu, dan pemilik aslinya adalah tragedi kemanusiaan! Setelah lulus SMA, saya pergi bekerja di pedesaan. Saya tidak mempunyai cukup makanan atau pakaian untuk menghangatkan diri setiap hari, dan saya harus melakukan pekerjaan fisik yang berat. Aku bahkan dikhianati oleh pacarku yang pergi ke pedesaan bersamaku!\nNyonya adalah keindahan desa, dan dia berkolusi dengan bajingan untuk mencuri tempat pemilik aslinya di perguruan tinggi, dan bahkan bergabung untuk membunuh pemilik aslinya. Bajingan dan nyonyanya kembali ke kota. Yang satu kuliah dan yang lain memulai bisnis.","am/h4RS"],["Lima elemen merindukanmu","五行缺你","衣青箬",0,"65","210623",2966,135,"Manusia menjadi hantu ketika mereka menjadi tua, dan segala sesuatu menjadi halus ketika mereka menjadi tua.\nQin Yan adalah roh kuno.\nSebagai pancaran api hijau di depan Sang Buddha, ia dapat dianggap sebagai \"lahir di keluarga terkenal\", tetapi Qin Yan memiliki sejarah kelam yang tak terkatakan.\nBasisnya hilang.\nTao Jing tersipu dan tersenyum bodoh pada Qin Yan, \"Saya tidak memiliki banyak pendidikan, bagaimana saya bisa mengucapkan nama Anda? \"\nQin Yan tersenyum, \"Nianyan. \"\n\"Kenapa kamu punya nama seperti itu, begitu banyak api, tetapi lima elemenmu kekurangan api? \"\n\"Tidak, aku kekuranganmu dalam lima elemenku. \"","pm/h48Q"],["Juara miskin istri kaya sang putri","郡主富婆的穷状元","三醉太白",0,"136.18.37.64.65","201125",3822,56,"Juara muda yang cerdas dan jenaka x putri yang lembut, rasional, dan gila kerja\nKisah seorang pria yang melakukan perjalanan ke era imajiner dan menjadi siswa nomor satu di sekolah menengah, namun harus bergantung pada seorang putri kaya untuk menjadi kekasihnya. Serang satu sama lain\nSatu kalimat: Selesai menyebarkan bunga","h10f"],["Stoples obat dan wanita dokternya","药罐子和她的医生小姐","三月春光不老",1,"54.120.122.103.65","200330",10499,243,"# Republik Tiongkok/Kampus/Cinta Rahasia/Pertumbuhan/Artikel Manis#\nPada tahun-tahun yang penuh gejolak, pada malam ketika tuan muda Chuncheng dipaksa menikahi istri barunya, kota Fengyang dihancurkan dan para bandit memanfaatkan kekacauan tersebut untuk mencuri pengantin wanita.\nChun Cheng menggunakan hasratnya untuk melindungi istri tercintanya ke luar kota dengan pisau, namun sayangnya dia terluka parah dan meninggal. Bangun - terlahir kembali sebagai tuan muda Republik Tiongkok yang menyamar sebagai laki-laki dan memegang toples obat sepanjang hari.\nZhixiu pingsan karena kesedihan. Saat dia membuka matanya, dia sudah berada di Republik Tiongkok. Identitasnya adalah seorang wanita bangsawan yang keluarganya mengalami kemunduran dan dikelilingi oleh harimau dan serigala.","hzuo"],["Tetap berpegang pada","固守","毛毛不是胖胖",0,"65","190604",11456,63,"Selama perang, dia memakai riasan merah dan dengan tegas bergabung dengan tentara untuk mengusir musuh asing.\nDi masa-masa sulit, dia kembali dari belajar di luar negeri, mengambil kotak obatnya, dan bergegas ke garis depan.\nAngin dan hujan bertiup kencang, perang berkecamuk, dan cinta serta perasaan tidak bisa disembunyikan.","hwbw"],["Panduan untuk non-saudara ipar","非嫂攻略","花野狸",0,"65","190529",17951,151,"Cinta pedesaan, berlatar di kota kecil pada tahun 1990-an.\nKakak ipar kedua jatuh dari langit, dan Lin Jinyun tercengang: Kakak kedua saya masih anak-anak, datanglah kepada saya jika terjadi sesuatu!\nIbu Lin: Bukan itu yang kamu inginkan, ambillah tindakan —— 【pukul bebek mandarin dengan tongkat】\nLin Jinyun: Bebek Mandarin?\nIbu Lin: Tidak, tidak ada yang salah di sini. Lihat aku menghancurkan bunga dengan tanganku yang kejam!\nLin Jinyun: Bu, apakah kamu yang menghancurkan bunganya atau aku? Lihat putrimu dianiaya, orang bilang aku depresi. . .\nIbu Lin: Apa itu depresi?\nLin Jinyun: Bahkan makan daging bebek mandarin pun rasanya tidak enak lagi.\nJiang Lan: Saya tidak takut, saya mendengkur, saya tidak depresi.\nAnak kedua dari keluarga Lin: Siapa saya? Dimana saya?","hvYg"],["Nona MUDAH","EASY小姐","金指",0,"154.74.120.117.65","190326",6832,173,"Ketika saya masih kecil, ayah saya sering mengirim saya ke rumah gadis sebelah untuk mendidik saya.\nPenampilan wanita muda itu sangat cantik, dan dia juga seorang kuda hitam yang menonjol di era ketika saudara perempuan kerajaan merajalela.\nDi mata wanita muda itu, sepertinya tidak ada masalah besar, jadi mantranya selalu \"Mudah, Mudah...\"","huIJ"],["Chengxi [zaman modern]","城西[近代]","子车赋",0,"120.103.65","190224",1369,15,"Sebuah ide yang didapat dari bermimpi tentang cinta yang hilang","huce"],["Di Miao","笛渺","varietea",0,"120.65","190105",951,20,"Suara serulingnya pelan, api perang berkobar, dan sekilas masa-masa sulit itu sudah cukup mengganggu hatiku.\nLu Dimiao, kamu harus pergi bersamaku.\nBagian terakhir dari teks lengkap, diperbarui setiap tiga hari","hsUs"],["Catatan Kelangsungan Hidup Sampah tahun 1980-an","八零年败类生存手札","雪中望月",1,"24.135.39.65","181114",11393,122,"Jiang Li, jenderal terkenal dari Kerajaan Wanita Berdaulat, meninggal dan terlahir kembali sebagai gadis desa kecil terkemuka di tahun 1980-an, dengan orang tua terkemuka dan sekelompok kerabat terkemuka. Jiang Li berkata bahwa hidup itu menyenangkan, tetapi persyaratannya tidak boleh terlalu tinggi. Dia menyukai kakek-nenek dan orang tua yang tidak berguna. Jiang Li senang dengan itu. Yang terkemuka tidak perlu bertransformasi, dan hanya menonton pertunjukan dengan tenang... Tapi jenderal wanita asli yang tidak punya teman di kehidupan sebelumnya berkata, orang ini milikku...\nBeberapa tahun kemudian, keadaan menjadi semakin buruk...\nDi mana sahabat seumur hidupku? Tuhan sedang mempermainkanku lagi!","hr9Y"],["Saya sedang melakukan siaran langsung di Desa Miao","我在苗寨做直播","钟慢",0,"65","180727",4454,133,"Xue Yi adalah pembawa acara siaran langsung perjalanan. Demi memecahkan rekor siaran langsung online yang ia buat tahun lalu, ia tak segan-segan melakukan perjalanan ke desa Miao pada tahun 1990-an untuk melakukan siaran langsung.\nDesa Danliu Miao memiliki adat istiadat rakyat yang sederhana dan budaya yang indah. Tempat ini dikenal sebagai mutiara Pegunungan Miao dan kampung halaman ratusan festival. Ia juga memiliki gadis-gadis Miao yang cantik, anggun dan antusias.\nPenonton penasaran sekaligus khawatir dengan budaya Miao yang misterius: Saya mendengar bahwa gadis-gadis Miao cantik, penuh gairah, dan pandai menggunakan \"pesona cinta\". Pembawa berita tidak boleh diculik oleh gadis-gadis Miao.","hpXz"],["Mengendarai keledai kembali ke tahun 1960-an","骑着毛驴回六零年代","月轮虚无",0,"28.65","180401",17922,319,"Xia Ye mengendarai keledai kecilnya dari abad ke-22 hingga tahun 1960-an. Dia bekerja keras untuk bertahan hidup di lingkungan saat itu dengan jari emasnya, menjalani warnanya sendiri, dan secara tidak langsung mengubah kehidupan orang-orang di sekitarnya...\nXiaobai: \"Yewa! Aku minta maaf padamu!!\" Xiaobai meletakkan kuku belakang kirinya, dan kedua keledai di depannya menyejajarkan kukunya.\nMata besar di bawah bulu mata yang panjang menatap Xia Ye dengan manis.\n\"Katakan padaku! Kenapa kamu kasihan padaku?\" Xia Ye meletakkan tangan kanannya di belakang punggung dan memegangnya erat-erat, sementara tangan kirinya menutupi dadanya dan diam-diam bersorak.\n\"Aku mengambil gaun merah kecil itu dari gadis lain kemarin!!\"","26564"],["Hiburan Korea: Saat dewa laki-laki berubah menjadi pelayan anjing yang setia","韩娱之当男神变成忠犬仆人","林绵绵",1,"120.56.75.180.65","170902",2899,36,"Setelah mabuk, dia terbangun dan tidak tahu ke negara atau era mana dia kembali.\nPeralatannya dianggap sebagai benda asing di dunia modern. Dia tidak mengerti bahasanya, tidak punya identitas, dan tidak punya uang. Dia tidak berguna di era yang aneh ini, sampai dia bertemu seseorang-\"Darurat? Apa nama ini? Aneh sekali. “Gadis itu sedang menunggang kuda sambil mengangkat cambuknya, dan tawanya semanis lonceng perak.\nDia berkeringat deras, “Ini G-Dragon. \"\n\"naga? “Gadis berseragam berkuda merah turun dari kudanya dan bertanya dengan ragu. Dia telah mempelajari sastra asing, tetapi dia tidak terlalu mahir di dalamnya.\nDia begitu bersemangat hingga hampir menitikkan air mata saat itu juga. Akhirnya, seseorang bisa mendengarnya.","14699"],["Perjalanan Singkat: Tujuh Puluh Dua Pacarku yang Berubah [GL]","快穿之我的七十二变女友[GL]","泥慕玉",0,"76.65","170114",4329,63,"","5383"],["Selir kesayangan sang marshal, milik kaisar wanita [GL]","女帝的元帅宠妃[GL]","葬心未亡人",1,"65","161229",4658,560,"Ketika Wan Yumo bangun, dia menemukan bahwa dia telah membangkitkan dirinya sendiri di tubuh Permaisuri Wu Zetian, satu-satunya permaisuri dalam sejarah, dan Selir Ning Ye Qingruo di istana.\nSejak saat itu, dunia terbalik, dan kami melakukan perjalanan ke era yang penuh gejolak di mana setan dan monster mengamuk, yang sangat berbeda dari catatan sejarah yang kami tahu...\nDia tidak meminta bantuan, dia hanya ingin bertahan hidup...\nMengubah nasib melawan takdir, keluar istana, dan bertarung di medan perang, apakah demi cinta atau demi kebebasan?\nTips sebelum membaca\n1. Novel fantasi lily yang disamarkan sebagai sejarah fiksi\n4. Ini hanya sekedar cerita, kurang menyeluruh, dan banyak hal yang perlu dikeluhkan.\n8. Pembukaan pada tanggal 30 Oktober 2015","4812"]];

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
const GS: number[] = [0,0,3,0,4,0,4,0,4,0,0,4,0,4,0,0,0,0,4,0,0,0,0,0,0,0,0,4,0,0,0,0,0,0,0,0,0,0,0,0,4,0];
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
