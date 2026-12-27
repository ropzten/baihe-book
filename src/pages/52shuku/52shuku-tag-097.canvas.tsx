import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Intrik kekuasaan";
const SUMMARY = "Rak tag Intrik kekuasaan katalog novel GL 52shuku: 29 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Intrik kekuasaan";
const SUB = "29 novel · tag Intrik kekuasaan · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":false},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":true},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Kembang sepatu Gui","归槿","半池墨浅",0,"35.152.97.37","261117",392,143,"Keluarga Xie dimusnahkan.\nUntuk menyelidiki kasus ini, Su Mo mengambil bagian dalam ujian kekaisaran wanita atas nama teman dekatnya \"Xie Buxian\".\nPutri tertua Duan Xijin memperhatikan situasi dengan mata dingin.\nDia ingin memeriksa dan menyeimbangkan Su Mo atas kejahatan menipu kaisar.\nNamun dalam perjalanannya terjadi perselisihan di istana, banjir dan kerusuhan sipil, serta perang di utara.\nDia menghitung semua orang di dunia, tapi dia merindukan dirinya sendiri.\nIronisnya,\n\"Xie Buxian\" yang asli belum mati,\nDi depan kedua pasukan, teman lama bertemu satu sama lain.\nSang putri dengan tegas menghunus pedangnya tetapi menemukan bahwa Su Mo sudah berdiri di depannya.\nDia berkata: Yang Mulia, saya di sini.\nTunggu sampai asap suar hilang,\nKehangatan di telapak tanganku masih ada.","17_b/bkfXP"],["Laut Tibet Selatan","藏南海","树莓的黑暗意志",0,"35.97.50","260604",955,154,"Putih di depan dan gelap di belakang, vixen Black Lotus x Kong Wu, jenderal wanita yang kuat, lembut dan tangguh\n[Setelah menjadi hitam, dia jatuh cinta dengan jenderal wanita yang lembut dan saling membunuh]\nSaat kami pertama kali bertemu, Lu Hong adalah pemuda paling cerdas di Jiangxia. Dia terkenal karena bakat dan budayanya yang indah. Satu-satunya kekurangannya adalah dia dibenci oleh anggota klannya ketika dia masih muda, dan mereka membunuhnya, menyebabkan dia jatuh sakit.\nDeng Zhu, putri Deng Qi, mantan gubernur Yizhou, berselisih antara Deng Qi dan Raja Luling, dan menyebabkan Raja Luling membuat masalah dan menghancurkan keluarganya. Untungnya, keluarga Lu menyelamatkannya dan menjadikannya selir hanya untuk Lu Hong.\nBerasal satu kali.","04_b/bkear"],["Ada keindahan di negara ini","江山有美人","有娴钱",1,"54.97.131.37.70","251225",2440,164,"CP utama: Seorang wanita yang menyamar sebagai seorang pria, pangeran licik × Selir Bailian yang bermulut manis dan pencinta pedang (saling membunuh dan jatuh cinta)\nWakil CP: Jenderal wanita yang jujur ​​dan sombong × Dokter wanita yang lembut dan menggoda (cinta rahasia dua arah)\nJiang Zhao, putra mahkota Kerajaan Jiang, memiliki temperamen yang lembut serta integritas politik dan bakat. Namun, sang ratu meninggal dalam usia muda dan istananya lemah, menjadikannya pedang tajam di tangan kaisar untuk membasmi keluarga tersebut.","25_b/bkcj7"],["Kepang rambut panjang akan dikenakan seumur hidup","一挽长发定终身","虚弱老登",0,"97.18.152.37.70","251126",2466,215,"Potret kelompok pertumbuhan perempuan di bawah dinasti feodal. Putri tertua melarang cinta rahasia, intrik politik, pencaplokan tanah, perselisihan keluarga, dan anak laki-laki jahat di mana pun. Putri tertua mengambil alih kekuasaan sebagai wali. Saling serang, he.\nBupati Putri × Jenderal Wanita Kerajaan Fu\nCinta rahasia besar dan serangan balik\nPada tahun ke-16 Xuanyuan, Xie Wenjun bertemu Chen Liangyu untuk pertama kalinya.\nXie Wenjun ingat hari itu cerah dengan matahari di atasnya. Dia tiba-tiba melihat dan jatuh cinta padanya selama bertahun-tahun di tempat yang sepi.","26_b/bkbMj"],["Jiebaisha","解白纱","叶壶",1,"77.91.97","250705",1840,334,"Atribut: Wanita medis × wanita buta\nCinta rahasia dua arah yang asam dan membara perlahan\nKetika Gu Yunli menyelamatkan Lin Muhe, putri Perdana Menteri, di malam hujan, dia hanya mengira itu adalah kebaikan seorang dokter. Namun kemudian, gadis buta dengan mata kasa putih ini selalu muncul di hadapannya \"secara kebetulan\" - berdoa di kuil Buddha, bertemu dengannya di ruang pengobatan secara kebetulan, dan bahkan memegangi wajahnya dan menciumnya ketika dia sedang jatuh cinta: \"Aroma obat di tubuh Yunli... baunya sangat harum.\"\nGu Yunli tahu betul bahwa pertikaian darah keluarga yang dipikulnya tidak terlepas dari latar belakang keluarga Lin Muhe. Dia memperingatkan dirinya sendiri: mendekatinya hanya untuk memanfaatkannya.","05_b/bjZH2"],["Setelah menikah dengan wanita sakit-sakitan A","嫁给病弱太女A后","步澹",1,"22.97.2.179.123.117","250524",3770,132,"Di akhir Dinasti Zhou, Chang'an berpindah tangan berulang kali, dan Xiao Yiguang, yang selalu memiliki reputasi baik, menjadi harta karun di pasar yang kacau balau. Semua orang ingin memanfaatkannya.\nJadi jenderal muda Kong Wu yang kuat, putri Xianbei yang membungkuk dan menembak angsa liar, kekasih masa kecil Raja Chu... banyak orang cantik datang ke rumah Pushe untuk melamar.\nDengan segala bunga dan matanya yang menawan, Xiao Yi tidak pernah menyentuh sehelai daun pun di tubuhnya, dan akhirnya menikah dengan seorang wanita muda dan sakit-sakitan yang hanya memiliki sisa hidup beberapa hari.\nSemua orang Qianyuan sangat rakus, tapi orang sakit ini masih memiliki prajurit yang kuat di tangannya untuk melindungi Xiao Yiguang dengan erat.","24_b/bjZjs"],["Sangkar kipas","樊笼","人面烂桃花",0,"77.97.70","250306",1058,105,"Tuan Lin Chen meninggal ketika dia berusia tiga belas tahun, dan ibunya tidak dapat diandalkan sejak dia masih kecil. Dia bosan dengan dunia, terasing, dan memiliki wajah seperti debitur.\nDia dibesarkan di sebuah kuil. Setelah menghadiri pemakaman gurunya, ia berhasil menjadi biksu dan memasuki tahap pensiun lebih cepat dari jadwal.\nSaya berpikir bahwa hidup saya akan biasa-biasa saja, tetapi secara kebetulan, saya bertemu dengan bintang jahat dalam takdir saya.\nBintang jahat cantik itu telah mengganggunya, mengundangnya untuk melihat-lihat Beijing yang ramai.\nMusim hujan masa muda Lin Chen sangat panjang, dan dia belum pernah menghadapi godaan yang begitu bersemangat dan tulus. Hatinya, yang tidak memiliki niat untuk memuja Sang Buddha, menyerah sepenuhnya.","06_b/bjXTU"],["Rencana kecantikan","美人谋","于欢",1,"97.37.70","250219",2905,429,"Putri jahat paranoid × jenderal wanita, dia, drama Machiavellian, novel feminis, pahlawan wanita penjahat (gila, kejam, jenaka dan licik)\nArtikel ini berjudul juga \"Sejarah Cinta dan Benci Antara Putri Gila dan Jenderal Pembunuh\" \"Istriku Bunuh Orang, Aku Kubur Jenazahnya, Istriku Bawa Pisau, Aku Asah Pedang\" \"Istriku Sangat Gila, Aku Sangat Mencintainya\" \"Jenderal Itu Kuat dan Mudah Dijatuhkan\"\nIni adalah kisah tentang seorang putri gila dan seorang jenderal wanita yang dilahirkan dengan ambisi dan metode kejam dan ingin menguasai dunia. Mereka jatuh cinta dan saling membunuh.","19_b/bjXFO"],["Cermin penggilingan","磨镜","楚枍唯",1,"77.97.70","250123",1236,291,"Bicarakan tentang hubungan sambil mengembangkan karier Anda.\nSetia kepada raja, serangan otak cinta patriotik\nHubungan antara jenderal wanita pertama di dinasti tersebut dan Ibu Suri tidak dapat digambarkan.\nDIA.\nKeduanya mengutamakan karier, tenang dan sadar, dan hampir tidak ada kesalahpahaman. Pertengkaran di tengah jalan juga karena alasan dan posisi obyektif.\nPlot utama, jalur karier, sesekali berbicara tentang hubungan, sedikit menarik\nXiao Yi terlahir sebagai harimau di medan perang, namun ia terjebak dalam sangkar bernama Yong'an dan tidak bisa bebas.\nSecara kebetulan, dia menyelamatkan seorang gadis yang jatuh ke dalam air, seorang gadis yang sangat cantik.\nGadis itu adalah Mu Liangyi, putri dari Kabupaten Anning yang menjadi terkenal di ibu kota baru-baru ini.","23_b/bjXyW"],["Jinzhongxue","锦中雪","胭脂蝉",0,"77.97.37.64","241206",690,197,"“Hati itu penuh cinta, tapi tak diketahui jaraknya? Tersembunyi di dalam hati, bagaimana bisa dikatakan dilupakan.”\nDi dunia yang penuh kekacauan dan para penguasa feodal yang bertikai ini, pasti ada seseorang yang berdiri untuk menertibkan kekacauan tersebut.\nSetelah kematian Kaisar Zhou, Putri Sui melarikan diri ke Kerajaan Wei, dan diberikan ke Kerajaan Xiang oleh Raja Wei untuk dinikahi. Putri Si putus asa dan ingin mati bersama Pangeran Xiang, namun diselamatkan oleh Luo He, putri jenderal Kerajaan Xiang.\nLuo He pernah berkata: \"Selama seseorang masih hidup, masih ada harapan, tetapi jika dia mati, tidak ada apa-apa.\"\nIa mengatakan, baik itu perebutan kekuasaan atau perang, perempuan tidak boleh dikorbankan.","06_b/bjW2d"],["Tuan Permaisuri selalu ingin melarikan diri","女帝师总想跑路","田园白菜",0,"97.37.70","240523",1858,129,"Liu Yuxiu memasuki pengadilan pada usia empat belas tahun dan menjadi perdana menteri pada usia enam belas tahun, menjadi legenda di mata ribuan orang. Untuk membantu kaisar baru menjadi orang yang berbakat dengan cepat, dia mengambil risiko yang sangat besar dan membiarkan air kotor dituangkan ke dirinya sendiri, berpikir bahwa suatu hari dia akan sukses dan pensiun, tetapi pada akhirnya dia masih gagal memenangkannya kembali.\nLi Nanzheng awalnya adalah seorang putri yang tidak populer, tetapi secara tidak sengaja menjadi permaisuri. Dia awalnya mengandalkan Taifu Liu, tetapi setelah dia naik takhta dan Taifu diangkat menjadi perdana menteri, semua orang mengatakan bahwa Perdana Menteri Liu bersifat monopoli dan tidak menganggapnya serius, sehingga dia menjadi malu.","23_b/bjTHX"],["Sulit untuk menjadi kaisar","皇上难当","融泥",1,"97.37.60","240409",2820,646,"Satu:\n\"Yang Mulia, Tuan Tobe Shiro pingsan lagi ketika dia pergi ke pengadilan tadi. Istrinya datang ke istana untuk membuat masalah, mengatakan bahwa Tuan Bai tidak bisa mencium bau durian, dan bertanya bajingan mana yang sengaja menyiksa dia dan suaminya!\"\n\"Apakah dia meragukanku?\"\n\"Belum!\"\n\"Itu bagus. Anda dapat mengirim seseorang untuk menyebarkan berita sekarang. Katakan saja keluarga Tuan Bai makan daun bawang setiap hari, yang membuat pejabat sipil dan militer di pengadilan tidak berani ke pengadilan. Nah, semakin banyak orang mengetahuinya, semakin baik!\"\n\"Yah, Yang Mulia... Anda sangat pintar!\"\n\"Tuan, bisakah Anda berhenti makan? Ini sudah tusuk daging kambing ketiga puluh yang Anda makan. Makanan di warung tidak bersih.","09_b/bjTjR"],["Perdana menteri wanita pertama di Dawan","大宛第一女宰辅","卢秋柏",0,"136.97.37","240309",1500,166,"\"Suatu hari nanti, sebagai seorang wanita, aku akan berdiri tegak bersamamu.\"\n[Sarjana nomor satu yang bersemangat × wanita medis yang dingin dan sombong]\n[Wanita yang menyamar menjadi pria/Pernikahan dulu, cinta nanti/Koleksi lanjutan \"Sembilan Wanita Merebut Keturunan\"]\n1. Lu Qiubai awalnya berpikir bahwa dia mungkin terjebak di kamar kerja selama sisa hidupnya seperti wanita dari keluarga pegawai negeri biasa.\nHingga terjadi kecelakaan mendadak, kakaknya dianiaya, ayahnya dipenjara, dan ibunya meninggal secara tragis. Dia terluka parah dan sekarat, namun diselamatkan oleh Jiang Lin, seorang wanita medis yang membantu dunia.\nDia terpaksa tinggal di negara asing tanpa nama, dan kejadian kematian tragis ibunya masih melekat di benaknya.","09_b/bjSE8"],["Jaga Liangzhou dengan satu kuda","匹马戍梁州","夏蝉七里",1,"54.97.37","240229",1482,518,"Selama periode Jianhe dari Dinasti Chu Besar, satu-satunya putra Marquis Liang Yuan tewas dalam pertempuran. Sebagai satu-satunya cucu Marquis Liang Yuan, Zhao Jin harus menyerah pada nasibnya dan menyamar sebagai seorang pria untuk menjaga keluarga yang semakin menurun. Begitu dia memasuki kota kekaisaran, dia dipaksa menikahi Putri Qin Xiheng dari Yi'an, dan kehidupan menganggurnya selama dua puluh tahun yang berpura-pura menjadi tuli dan bisu pun berakhir.\nOrang tua kaisar: Aku sangat mencintaimu. Aku harus menjadikanmu menantu yang baik. Aku akan menerimamu. Aku akan menerimamu.\nZhao Jin :? ? ?\nMalam pernikahan——\nQin Xiheng: Menjauhlah dariku. Anda adalah orang udik pedesaan. Aku bosan melihatmu. Minggir!\nZhao Jin: Ya!\nSaya tidak tahu berapa lama setelah menikah——","29_b/bjS4a"],["Ribuan Mimpi","千秋梦","流鸢长凝",1,"97.152.70","231221",1665,312,"①Pahlawan wanita bukanlah orang baik\n② Negara khayalan, harap lakukan penelitian sebagaimana mestinya\n③Putri Yan yang tidak bermoral dan tidak bermoral\n④Potret grup.\nAda tiga benua di lautan, setiap benua memiliki negara, dan ketiga kerajaan berdiri bersama.\nNama negara di Dongluzhou adalah Dayong. Ia memerintah lima negara bagian, masing-masing memiliki pangerannya sendiri.\nPara pangeran dari lima negara bagian menjadi semakin berkuasa, kaisar lemah, dan Dayongyin dalam bahaya kehancuran.\nPada malam Dinasti Yuan, Putri Zhaoning Cui Ling memasuki rumah Raja Yan Xiao Zhuo sendirian.\nXiao Zhuo bertanya padanya dengan sembrono: \"Apakah kamu benar-benar memikirkannya?\"\nCui Ling berkata dengan sungguh-sungguh: \"Saya ingin seluruh Dayong.\"","21_b/bjR1K"],["Karakter pahlawan wanita dalam novel sadis \"Through the Book\" telah runtuh","穿书之虐文女主崩人设了","二月面包",1,"54.97.64.70","230813",2550,120,"Peringatan sebelumnya: bagian depannya menyebalkan, protagonisnya adalah pecundang besar! !\n\"Tahun susu dan serigala menyerang di bagian bawah * tahun dingin dan perut hitam ada di bagian atas\"\nBerusia tiga tahun, wanita menyamar sebagai pria, 1v1, lambat dalam pemanasan, Machiavellian, kuat\nSui Wen, seorang siswa sekolah menengah atas, begadang hingga larut malam untuk membaca novel berdarah dan kejam, dan keesokan harinya dia secara tidak sengaja berpakaian seperti seorang pangeran kecil yang tidak ada dalam buku tersebut.\nSebagai pemuda berprestasi di bawah pendidikan sosialis, Sui Wen bersumpah untuk melindungi Wei Peizi yang menakjubkan sendirian.\nMelindungi, melindungi, ya? Wei Peizi, kamu bukan tipe orang yang mudah dianiaya.\nPotongan putih hitam benar-benar hitam.","b/bjPUc"],["Xianyun Shexue GL","闲云涉雪GL","轻衣琼临",0,"97.74.70","230513",1260,117,"Kombinasi kuat Shuangyujie 1v1\nDia menggoda dewa di setiap kesempatan x Tsundere, pembunuh kaya, dingin, dan cantik\nOrang yang sinis dan tidak terkendali berkulit putih dan berkulit hitam;\nSelama Anda memberi uang, tidak ada masalah.\n★CP utama adalah tentang perselisihan dan dendam, wakil CP tidak pandai dalam taktik, dan semua staf jahat\n(sedikit membakar otak)\nAda rumor bahwa ratusan tahun yang lalu, dia menjadi terkenal karena masa mudanya dan kesembronoannya. Bahkan ada puisi yang mengatakan:\nBerjajar di sungai dengan pakaian putih di malam yang dingin, Kapulaga menggila dan menakutkan di mana-mana.\nCahaya dingin tiba-tiba menembus kabut hijau, dan pedang awan yang menganggur keluar untuk mengobarkan gelombang salju.","b/bjOKe"],["Pilihan putri tertua","长公主的偏爱","二月面包",1,"54.97.37.64.70","230427",4991,178,"Ketika dia berumur sepuluh tahun, dia lamban, Machiavellian dan kejam. (Putri tertua melakukan pernikahan palsu, itu tidak penting)\nDi hari pertama memasuki Chang'an, Yan Jin yang mengenakan pakaian compang-camping hanya membawa liontin giok sebagai tanda terima kasih kepada kerabatnya dan bungkusan compang-camping berisi baju ganti. Ketika saya melihat Shili Hongzhuang, putri kebanggaan hari itu, di Jalan Zhuque, saya hanya bisa menghela nafas dalam hati betapa baiknya orang yang bisa menikahinya.\nDari anak haram yang sekamar dengan para pelayannya, hingga seorang tukang buku yang menemani putra mahkota keluar masuk istana. Dari titik awal yang memalukan ini, Yan Jin memenangkan hati Raja Kanaan dan menjadi menteri yang ditakuti di Kementerian Kehakiman.","b/bjO0W"],["Permaisuri yang dingin dan dingin merencanakan dunia","清冷驸马之权谋天下","孤舟煮酒",1,"54.97","220720",1273,119,"Artikel ini didasarkan pada taktik dan alur plot kuno, diselingi dengan keterikatan cinta-benci tiga orang, dan endingnya adalah 1v1.\nDaftar tag: asli, bunga bakung, sejarah fiksi, cinta, marquis istana, sadomasokisme mendalam, wanita yang menyamar sebagai pria, di atas pengadilan, perspektif kerja: tidak diketahui, gaya kerja: drama","b/bjLIo"],["Putra Mahkota","女世子","于欢",0,"54.97.37.53","220603",2521,422,"Kehidupan sehari-hari putri Dinasti Ming Tag: marquis istana, wanita kuat, wanita menyamar sebagai pria Protagonis: Zhao Xiyan Peran pendukung: Putri Jinyang Zhao Jinhe, Gu Qianlan, Yang Shuyao, Sun Zitong, Wang Ruo…","b/bjLpL"],["Su Chen terlambat","苏臣来迟","月云门",1,"97.37.64","220515",323,70,"Menteri Su (shu) datang terlambat\nPada tahap awal, Su Qingyu terutama bertarung dan membunuh, dan kemudian, Chen Qingyu menggunakan kekuatan dan taktiknya untuk membuka auranya.\nKorban takhta, umpan meriam untuk intrik politik, putri tertua suatu negara.\nMisinya gagal, dan setelah melakukan perjalanan selama seribu tahun, dia menjadi pembunuh yang bermartabat dan menjadi pembantu perbatasan.\nSaya ingin mengajak Anda menunggang kuda di padang rumput, berdiri di lapangan, dan mendominasi dunia.\n3. Plot utama la la la\n4. Protagonis punya otak\nSatu kalimat: Jenderal dan putri, bersaing di dunia","b/bjLbC"],["Berusaha menjadi penerus Era Chuan Shu","争做穿书时代接班人","薄西",0,"97.64","210705",4061,183,"\"Motto sekolah Akademi Huaguo Chuan Shu: Jangan merobek buku, jangan membakar buku, jangan menyalahgunakan NPC, jangan secara paksa mengubah akhir dari karya aslinya...\"\nQianyan sedang membaca setengah jalan ketika dia disela oleh kakak perempuan seniornya Yi Wu: \"Oke, saya sudah cukup membaca hari ini. Jangan lakukan itu lagi lain kali.\"\nNamun, dalam beberapa hari, kantor keamanan sekolah menerima beberapa pemberitahuan tambahan:\n'Mahasiswa tahun pertama Sains Terapan Chuanshu: Qianyan, pernah dikritik karena memaksa protagonis novel pertanian untuk terlibat dalam intrik politik. '\n‘Siswa tahun pertama Sains Terapan Chuanshu: Qian Yan, yang pernah dihukum karena menukar identitas NPC secara paksa. '\nYi Wu: \"Tidakkah menurutmu kamu sedikit memberontak?\"","pm/h4HD"],["Berikut ini bersalah atas GL","以下犯上gl","墨钧",1,"97.37.122.64","210312",8739,241,"Guan Tong merasa sedikit kasihan dalam mimpinya, yang merupakan seorang kaisar boneka kuno dari dinasti yang tidak dikenal.\nJika Anda tidak bisa membaca atau membaca, tidak masalah, dia akan mengajari Anda.\nJika Anda tidak tahu bagaimana menjadi Machiavellian, tidak masalah. Jika Anda memiliki pengalaman lima ribu tahun, Anda masih tidak bisa menyalin pekerjaan rumah?\nGuan Tong bekerja keras untuk meniru pekerjaan rumahnya, melatih anak kecil malang itu untuk menjadi sukses, dan kembali lagi. Namun, dia sakit parah, dan dia tidak dapat bertahan dari kemoterapi, dan kakinya mati karena tendangan.\nTanpa diduga, ketika saya membuka mata lagi, saya akan melakukan perjalanan kembali ke masa kecil yang malang dan menjadi pelayan di istana.","pm/h21I"],["Komandan Alpha sedang tidak bekerja di rumah","Alpha指挥官赋闲在家后","非羽无面",0,"97.70.89","201123",3844,213,"Lacak pengaturan feromon. Desain aslinya adalah desain aslinya!\nSetting terbalik di periode spesial, teks manis, heroine besar, heroine lebih giat.\nHubungannya tidak lambat berkembang, plot lambat berkembang, plot Machiavellian, banyak setting private, juga terbaik kedua, dijamin HE\nApa yang akan kamu lakukan ketika semua orang mengira kamu adalah orang tak berguna yang hanya menunggu kematian?\nYu Yin [dengan percaya diri]: \"Saya minta maaf. Orang tua saya bekerja sangat keras hanya untuk membiarkan putri mereka melakukan apa pun yang mereka inginkan.\"\nApa yang Anda pikirkan ketika semua orang memuji pasangan Anda karena begitu cerdas, bijaksana dan berani namun sama sekali mengabaikan Anda?\nYu Yin [menangis penuh rasa syukur]: “Saya tidak ingin bekerja keras lagi.”\nKapan...","h1zb"],["Semoga Anda aman","愿你安生","哥特式涂鸦",1,"97.64","201022",1816,212,"Waktu dan ruanglah yang membawaku ke tempat ini. Saya pikir saya akan tetap hidup membosankan seperti sebelumnya. Tapi sejak pertama kali aku melihatnya, aku merasa takdir selalu menjadi lelucon, selalu mengambil keputusan sendiri, namun baru kali ini aku menerimanya dengan senang hati.\nPerang, intrik, darah, cinta. Penggunaan dan pengkhianatan, kepalsuan dan kebenaran, hidup atau mati. Terlalu sedikit orang yang mencintaimu di dunia ini, jadi aku datang ke sisimu. Dalam hidup ini, saya hanya ingin melindungi kesehatan dan keselamatan Anda.\nPutri yang menyusun strategi × pengemis kecil yang pemberani dan banyak akal\nSatu kalimat: perjalanan waktu, konspirasi","h1g8"],["Bunga pir berwarna musim semi","春染梨花开","南国有花月",1,"77.54.97.37","191220",8898,260,"Ini adalah kisah tentang seorang penyerang yang licik dan licik serta seorang penderita yang cerdik dan sombong!\nDia menjadi pejabat untuk menemukan pelaku sebenarnya yang menghancurkan keluarganya. Dia dihargai oleh sang putri dan dikagumi oleh wanita, tapi selalu hanya ada satu orang di hatinya.\nCinta, benci, dan benci termasuk intrik di pengadilan. Siapakah yang mengendalikan naik turunnya, dan siapakah yang tidak bersalah?\nCinta adalah dilema antara keadilan dan keadilan,\nLagi pula, Anda tidak bisa mendapatkan kue dan memakannya juga!","hyD2"],["Aku ingin menjadi tua bersamamu, bolehkah kamu tahu?","愿与卿老，卿可知晓","瑜觞",0,"97.37.158","190104",5153,57,"Duanmu Li awalnya adalah seorang pembunuh yang kejam dan berdarah dingin. Dia meninggal secara tak terduga selama misi. Dia ditakdirkan untuk melakukan perjalanan ke dinasti khayalan. Dia memegang posisi tinggi dan dikelilingi oleh bintang-bintang, tetapi dia jatuh cinta pada Bai Qingmeng, putri perdana menteri yang tidak bisa menahan diri. Namun, pada zaman dahulu, keduanya dibebani terlalu banyak. Kehormatan keluarga, intrik, dan perebutan kekuasaan membuat mereka kelelahan. Pilihan Bai Qingmeng berulang kali menghancurkan hati Duanmu Li. Tidak bisa mencintai adalah penderitaan terbesar dalam hidup Duanmu Li. Setelah melakukan perjalanan kembali ke zaman modern, Bai Qingmeng tidak menyangka bahwa Bai Qingmeng juga akan melakukan perjalanan melintasi waktu.","hsSd"],["Dokumenter Strategi Sang Putri","王女攻略纪实","红瓷千川",1,"97.122.70","181016",5143,110,"\"You Are the Worst in the World\" adalah game pengembangan strategi fiksi yang baru dikembangkan oleh sebuah negara kepulauan.\nSatu-satunya objek dalam game yang tidak dapat ditaklukkan: Putri Lillian, Ratu Dosa - Anda harus membantunya naik takhta Ratu dan menciptakan era \"Dinasti Kegelapan\" yang terkuat.\nSetelah Cen Wei mengandalkan sirkuit otak uniknya untuk mengirim sang putri dan dirinya sendiri ke guillotine...\nDia berkata dengan sedih: Saya tidak ingin diberi kesempatan untuk bepergian hanya karena saya mencapai akhir yang misterius!\nNamun itu bukanlah hal yang paling menyakitkan. Yang lebih menyakitkan lagi adalah dia mengetahui bahwa putri ini agak manis. Bagaimana dia bisa mengirimnya ke tahta ratu ketika dia tidak lagi menjadi ahli strategi?","hqYi"],["Yang Mulia, berjalanlah perlahan GL","王爷，慢走GL","易临安",0,"97.37.155.123","170330",18324,90,"Rumor mengatakan bahwa Fang Tan, Pangeran Cheng dari Dinasti saat ini, sama tampan dan tampannya dengan Pan An. Semua wanita di dunia mendambakan kesempatan untuk bertemu dengannya suatu hari nanti, meski hanya sekilas. Jika mereka bisa menikah dengannya, itu akan menjadi berkah yang telah mereka tanam selama tiga kehidupan! ! ! Siapa yang menyangka bahwa dekrit kekaisaran yang mengabulkan pernikahan akan langsung menghancurkan impian para wanita tersebut. Wanita-wanita itu tidak hanya membenci kaisar saat ini, tetapi juga membenci wanita yang menikah dengannya.\nWanita itu menangis dengan keras, \"Tuanku, tolong jangan nikahi dia! Keluargaku 10.000 kali lebih cantik dari dia!!!\"\nWanita kedua mengertakkan gigi dan berkata, \"Pangeran pasti diancam oleh wanita itu.","6901"]];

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
const GS: number[] = [0,6,0,0,6,5,6,0,6,0,0,0,0,0,6,6,6,0,6,0,0,6,0,5,6,0,0,6,0];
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
