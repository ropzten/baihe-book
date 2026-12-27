import { Page, useState, useEffect, useMemo, useRef, type CSSProperties, type ChangeEvent, withBase } from "grok/canvas";

type Row = [string, string | 0, string, number, string, string, number, number | string, string, string];
type Nav = { key: string; title: string; sub: string; url: string; current: boolean };

const TITLE = "Rak Novel GL · Yandere";
const SUMMARY = "Rak tag Yandere katalog novel GL 52shuku: 36 novel · dari yang terbaru.";
const HEAD = "Rak Novel GL · Yandere";
const SUB = "36 novel · tag Yandere · dari yang terbaru";
const INFO: { total: number; range: string; shelves: number; counted: number; top: [string, number][] } | null = null;
const NAV: Nav[] = [{"key":"home","title":"Rak Novel GL","sub":"Beranda katalog","url":"/","current":false},{"key":"tags","title":"Rak tag","sub":"Semua rak tag","url":"/#rak-tag","current":false},{"key":"t122","title":"Manis dan dimanja","sub":"2.998 novel","url":"/52shuku/52shuku-tag-122/","current":false},{"key":"t120","title":"Yuri modern","sub":"2.142 novel","url":"/52shuku/52shuku-tag-120/","current":false},{"key":"t077","title":"Cinta pada satu orang","sub":"1.906 novel","url":"/52shuku/52shuku-tag-077/","current":false},{"key":"t056","title":"Dunia hiburan","sub":"1.108 novel","url":"/52shuku/52shuku-tag-056/","current":false},{"key":"t139","title":"Masuk ke dunia novel","sub":"1.068 novel","url":"/52shuku/52shuku-tag-139/","current":false},{"key":"t070","title":"Dua tokoh sama-sama kuat","sub":"851 novel","url":"/52shuku/52shuku-tag-070/","current":false},{"key":"t037","title":"Yuri zaman kuno","sub":"814 novel","url":"/52shuku/52shuku-tag-037/","current":false},{"key":"t050","title":"Jodoh yang serasi","sub":"741 novel","url":"/52shuku/52shuku-tag-050/","current":false},{"key":"t064","title":"Pasangan lebih muda","sub":"695 novel","url":"/52shuku/52shuku-tag-064/","current":false},{"key":"t141","title":"Sistem","sub":"625 novel","url":"/52shuku/52shuku-tag-141/","current":false},{"key":"t117","title":"Memuaskan","sub":"608 novel","url":"/52shuku/52shuku-tag-117/","current":false},{"key":"t132","title":"Rujuk kembali","sub":"603 novel","url":"/52shuku/52shuku-tag-132/","current":false},{"key":"t076","title":"Lintas dunia cepat","sub":"509 novel","url":"/52shuku/52shuku-tag-076/","current":false},{"key":"t002","title":"ABO","sub":"461 novel","url":"/52shuku/52shuku-tag-002/","current":false},{"key":"t099","title":"Kehidupan sekolah","sub":"427 novel","url":"/52shuku/52shuku-tag-099/","current":false},{"key":"t165","title":"CEO keluarga kaya","sub":"363 novel","url":"/52shuku/52shuku-tag-165/","current":false},{"key":"t010","title":"Tokoh utama uke","sub":"356 novel","url":"/52shuku/52shuku-tag-010/","current":false},{"key":"t018","title":"Saling seme","sub":"333 novel","url":"/52shuku/52shuku-tag-018/","current":false},{"key":"t167","title":"Ringan","sub":"319 novel","url":"/52shuku/52shuku-tag-167/","current":false},{"key":"t082","title":"Penyelamatan","sub":"313 novel","url":"/52shuku/52shuku-tag-082/","current":false},{"key":"t011","title":"Tokoh utama seme","sub":"306 novel","url":"/52shuku/52shuku-tag-011/","current":false},{"key":"t019","title":"Xianxia","sub":"294 novel","url":"/52shuku/52shuku-tag-019/","current":false},{"key":"t074","title":"Wanita dewasa anggun","sub":"248 novel","url":"/52shuku/52shuku-tag-074/","current":false},{"key":"t101","title":"Musuh yang jadi kekasih","sub":"242 novel","url":"/52shuku/52shuku-tag-101/","current":false},{"key":"t170","title":"Kehidupan kota","sub":"239 novel","url":"/52shuku/52shuku-tag-170/","current":false},{"key":"t055","title":"Tokoh pendukung wanita","sub":"236 novel","url":"/52shuku/52shuku-tag-055/","current":false},{"key":"t054","title":"Wanita menyamar jadi pria","sub":"215 novel","url":"/52shuku/52shuku-tag-054/","current":false},{"key":"t135","title":"Bertani dan membangun hidup","sub":"200 novel","url":"/52shuku/52shuku-tag-135/","current":false},{"key":"t091","title":"Cinta diam-diam","sub":"200 novel","url":"/52shuku/52shuku-tag-091/","current":false},{"key":"t168","title":"Menyesal setelah ditinggal","sub":"200 novel","url":"/52shuku/52shuku-tag-168/","current":false},{"key":"t138","title":"Ruang dimensi pribadi","sub":"195 novel","url":"/52shuku/52shuku-tag-138/","current":false},{"key":"t123","title":"Melahirkan anak","sub":"180 novel","url":"/52shuku/52shuku-tag-123/","current":false},{"key":"t115","title":"Tokoh tumbal","sub":"168 novel","url":"/52shuku/52shuku-tag-115/","current":false},{"key":"t150","title":"Cantik, kuat, tragis","sub":"159 novel","url":"/52shuku/52shuku-tag-150/","current":false},{"key":"t035","title":"Dua sudut pandang","sub":"158 novel","url":"/52shuku/52shuku-tag-035/","current":false},{"key":"t179","title":"Teman masa kecil","sub":"155 novel","url":"/52shuku/52shuku-tag-179/","current":false},{"key":"t158","title":"Cinta penuh derita","sub":"146 novel","url":"/52shuku/52shuku-tag-158/","current":false},{"key":"t022","title":"Nikah dulu, cinta kemudian","sub":"143 novel","url":"/52shuku/52shuku-tag-022/","current":false},{"key":"t174","title":"Penggoda","sub":"130 novel","url":"/52shuku/52shuku-tag-174/","current":false},{"key":"t006","title":"Disukai semua orang","sub":"127 novel","url":"/52shuku/52shuku-tag-006/","current":false},{"key":"t096","title":"Kiamat","sub":"119 novel","url":"/52shuku/52shuku-tag-096/","current":false},{"key":"t003","title":"Fanfiksi Harry Potter","sub":"108 novel","url":"/52shuku/52shuku-tag-003/","current":false},{"key":"t184","title":"Bunga di puncak (sosok dingin)","sub":"106 novel","url":"/52shuku/52shuku-tag-184/","current":false},{"key":"t131","title":"Cinta dan benci","sub":"98 novel","url":"/52shuku/52shuku-tag-131/","current":false},{"key":"t178","title":"CEO dominan","sub":"94 novel","url":"/52shuku/52shuku-tag-178/","current":false},{"key":"t151","title":"Kuliner","sub":"92 novel","url":"/52shuku/52shuku-tag-151/","current":false},{"key":"t159","title":"Penuh derita","sub":"92 novel","url":"/52shuku/52shuku-tag-159/","current":false},{"key":"t053","title":"Tokoh wanita kuat","sub":"90 novel","url":"/52shuku/52shuku-tag-053/","current":false},{"key":"t169","title":"Bangkit dari keterpurukan","sub":"87 novel","url":"/52shuku/52shuku-tag-169/","current":false},{"key":"t075","title":"Setia seperti anjing","sub":"87 novel","url":"/52shuku/52shuku-tag-075/","current":false},{"key":"t042","title":"Pemalas","sub":"85 novel","url":"/52shuku/52shuku-tag-042/","current":false},{"key":"t089","title":"Antariksa","sub":"81 novel","url":"/52shuku/52shuku-tag-089/","current":false},{"key":"t047","title":"Balas dendam","sub":"68 novel","url":"/52shuku/52shuku-tag-047/","current":false},{"key":"t051","title":"Kehilangan ingatan","sub":"65 novel","url":"/52shuku/52shuku-tag-051/","current":false},{"key":"t127","title":"Cinta pertama yang tak terlupakan","sub":"59 novel","url":"/52shuku/52shuku-tag-127/","current":false},{"key":"t130","title":"Siaran langsung","sub":"59 novel","url":"/52shuku/52shuku-tag-130/","current":false},{"key":"t156","title":"Hewan peliharaan lucu","sub":"58 novel","url":"/52shuku/52shuku-tag-156/","current":false},{"key":"t039","title":"Dari zaman kuno ke masa kini","sub":"56 novel","url":"/52shuku/52shuku-tag-039/","current":false},{"key":"t087","title":"Dunia tanpa batas","sub":"55 novel","url":"/52shuku/52shuku-tag-087/","current":false},{"key":"t105","title":"Kocak","sub":"55 novel","url":"/52shuku/52shuku-tag-105/","current":false},{"key":"t009","title":"Zombie","sub":"54 novel","url":"/52shuku/52shuku-tag-009/","current":false},{"key":"t092","title":"Pengganti","sub":"51 novel","url":"/52shuku/52shuku-tag-092/","current":false},{"key":"t152","title":"Banyak tokoh","sub":"47 novel","url":"/52shuku/52shuku-tag-152/","current":false},{"key":"t154","title":"Dunia kerja","sub":"47 novel","url":"/52shuku/52shuku-tag-154/","current":false},{"key":"t102","title":"Lidah tajam","sub":"47 novel","url":"/52shuku/52shuku-tag-102/","current":false},{"key":"t065","title":"Cerita era lampau","sub":"42 novel","url":"/52shuku/52shuku-tag-065/","current":false},{"key":"t049","title":"Anak kesayangan langit","sub":"39 novel","url":"/52shuku/52shuku-tag-049/","current":false},{"key":"t162","title":"Fantasi Barat","sub":"39 novel","url":"/52shuku/52shuku-tag-162/","current":false},{"key":"t155","title":"Licik di balik senyum","sub":"36 novel","url":"/52shuku/52shuku-tag-155/","current":false},{"key":"t126","title":"Yandere","sub":"36 novel","url":"/52shuku/52shuku-tag-126/","current":true},{"key":"t063","title":"Guru dan murid","sub":"35 novel","url":"/52shuku/52shuku-tag-063/","current":false},{"key":"t068","title":"Dunia lain","sub":"34 novel","url":"/52shuku/52shuku-tag-068/","current":false},{"key":"t103","title":"Era Republik Tiongkok","sub":"34 novel","url":"/52shuku/52shuku-tag-103/","current":false},{"key":"t021","title":"Kultivasi","sub":"33 novel","url":"/52shuku/52shuku-tag-021/","current":false},{"key":"t097","title":"Intrik kekuasaan","sub":"29 novel","url":"/52shuku/52shuku-tag-097/","current":false},{"key":"t012","title":"Reuni setelah lama berpisah","sub":"26 novel","url":"/52shuku/52shuku-tag-012/","current":false},{"key":"t066","title":"Dunia pascakiamat tandus","sub":"25 novel","url":"/52shuku/52shuku-tag-066/","current":false},{"key":"t036","title":"Keduanya terlahir kembali","sub":"24 novel","url":"/52shuku/52shuku-tag-036/","current":false},{"key":"t033","title":"Cerita episodik","sub":"23 novel","url":"/52shuku/52shuku-tag-033/","current":false},{"key":"t060","title":"Intrik istana","sub":"22 novel","url":"/52shuku/52shuku-tag-060/","current":false},{"key":"t113","title":"Fanfiksi Naruto","sub":"19 novel","url":"/52shuku/52shuku-tag-113/","current":false},{"key":"t149","title":"Fanfiksi Prince of Tennis","sub":"19 novel","url":"/52shuku/52shuku-tag-149/","current":false},{"key":"t164","title":"Membaca pikiran","sub":"18 novel","url":"/52shuku/52shuku-tag-164/","current":false},{"key":"t144","title":"Mengelola usaha","sub":"18 novel","url":"/52shuku/52shuku-tag-144/","current":false},{"key":"t180","title":"Dunia hiburan Korea","sub":"17 novel","url":"/52shuku/52shuku-tag-180/","current":false},{"key":"t124","title":"Esports","sub":"17 novel","url":"/52shuku/52shuku-tag-124/","current":false},{"key":"t008","title":"Fantasi oriental","sub":"16 novel","url":"/52shuku/52shuku-tag-008/","current":false},{"key":"t030","title":"Investigasi kriminal","sub":"16 novel","url":"/52shuku/52shuku-tag-030/","current":false},{"key":"t005","title":"Dibenci semua orang","sub":"15 novel","url":"/52shuku/52shuku-tag-005/","current":false},{"key":"t183","title":"Identitas rahasia","sub":"15 novel","url":"/52shuku/52shuku-tag-183/","current":false},{"key":"t044","title":"Kesayangan semua orang","sub":"14 novel","url":"/52shuku/52shuku-tag-044/","current":false},{"key":"t143","title":"Fanfiksi Impian Paviliun Merah","sub":"13 novel","url":"/52shuku/52shuku-tag-143/","current":false},{"key":"t191","title":"Tokoh serba hebat","sub":"13 novel","url":"/52shuku/52shuku-tag-191/","current":false},{"key":"t111","title":"Hangat","sub":"12 novel","url":"/52shuku/52shuku-tag-111/","current":false},{"key":"t043","title":"Sentinel dan Guide","sub":"12 novel","url":"/52shuku/52shuku-tag-043/","current":false},{"key":"t098","title":"Fanfiksi Detektif Conan","sub":"11 novel","url":"/52shuku/52shuku-tag-098/","current":false},{"key":"t147","title":"Lintas anime","sub":"11 novel","url":"/52shuku/52shuku-tag-147/","current":false},{"key":"t046","title":"Membangun infrastruktur","sub":"11 novel","url":"/52shuku/52shuku-tag-046/","current":false},{"key":"t114","title":"Tukar jiwa","sub":"11 novel","url":"/52shuku/52shuku-tag-114/","current":false},{"key":"t119","title":"Metafisika","sub":"10 novel","url":"/52shuku/52shuku-tag-119/","current":false},{"key":"t106","title":"Zaman purba mitologis","sub":"10 novel","url":"/52shuku/52shuku-tag-106/","current":false},{"key":"t059","title":"Intrik rumah tangga bangsawan","sub":"9 novel","url":"/52shuku/52shuku-tag-059/","current":false},{"key":"t148","title":"Lintas film Barat","sub":"9 novel","url":"/52shuku/52shuku-tag-148/","current":false},{"key":"t058","title":"Juara kelas","sub":"8 novel","url":"/52shuku/52shuku-tag-058/","current":false},{"key":"t069","title":"Merebut paksa","sub":"8 novel","url":"/52shuku/52shuku-tag-069/","current":false},{"key":"t136","title":"Ujian kekaisaran","sub":"8 novel","url":"/52shuku/52shuku-tag-136/","current":false},{"key":"t160","title":"Bangsa serangga","sub":"7 novel","url":"/52shuku/52shuku-tag-160/","current":false},{"key":"t081","title":"Detektif","sub":"7 novel","url":"/52shuku/52shuku-tag-081/","current":false},{"key":"t052","title":"Dunia perempuan berkuasa","sub":"7 novel","url":"/52shuku/52shuku-tag-052/","current":false},{"key":"t072","title":"Murid","sub":"7 novel","url":"/52shuku/52shuku-tag-072/","current":false},{"key":"t153","title":"Gim daring","sub":"6 novel","url":"/52shuku/52shuku-tag-153/","current":false},{"key":"t177","title":"Hugo orang Paris","sub":"6 novel","url":"/52shuku/52shuku-tag-177/","current":false},{"key":"t121","title":"Romansa modern","sub":"6 novel","url":"/52shuku/52shuku-tag-121/","current":false},{"key":"t071","title":"Aktor terbaik","sub":"5 novel","url":"/52shuku/52shuku-tag-071/","current":false},{"key":"t190","title":"Naga","sub":"5 novel","url":"/52shuku/52shuku-tag-190/","current":false},{"key":"t112","title":"Nuansa Hong Kong","sub":"5 novel","url":"/52shuku/52shuku-tag-112/","current":false},{"key":"t086","title":"Tanpa pasangan","sub":"5 novel","url":"/52shuku/52shuku-tag-086/","current":false},{"key":"t079","title":"Berganti peran seme","sub":"4 novel","url":"/52shuku/52shuku-tag-079/","current":false},{"key":"t034","title":"Fanfiksi sejarah","sub":"4 novel","url":"/52shuku/52shuku-tag-034/","current":false},{"key":"t062","title":"Manga shonen","sub":"4 novel","url":"/52shuku/52shuku-tag-062/","current":false},{"key":"t142","title":"Alur sistem","sub":"3 novel","url":"/52shuku/52shuku-tag-142/","current":false},{"key":"t067","title":"Benua dunia lain","sub":"3 novel","url":"/52shuku/52shuku-tag-067/","current":false},{"key":"t027","title":"Enam kelopak ringan","sub":"3 novel","url":"/52shuku/52shuku-tag-027/","current":false},{"key":"t015","title":"Era 90-an","sub":"3 novel","url":"/52shuku/52shuku-tag-015/","current":false},{"key":"t000","title":"Fanfiksi BL","sub":"3 novel","url":"/52shuku/52shuku-tag-000/","current":false},{"key":"t041","title":"Fanfiksi Jujutsu Kaisen","sub":"3 novel","url":"/52shuku/52shuku-tag-041/","current":false},{"key":"t137","title":"Fiksi ilmiah","sub":"3 novel","url":"/52shuku/52shuku-tag-137/","current":false},{"key":"t145","title":"Lintas drama","sub":"3 novel","url":"/52shuku/52shuku-tag-145/","current":false},{"key":"t146","title":"Lintas dunia silat","sub":"3 novel","url":"/52shuku/52shuku-tag-146/","current":false},{"key":"t173","title":"Liyu nomor satu","sub":"3 novel","url":"/52shuku/52shuku-tag-173/","current":false},{"key":"t029","title":"Membesarkan anak","sub":"3 novel","url":"/52shuku/52shuku-tag-029/","current":false},{"key":"t045","title":"Menimbun persediaan","sub":"3 novel","url":"/52shuku/52shuku-tag-045/","current":false},{"key":"t014","title":"Paman kaisar kesembilan","sub":"3 novel","url":"/52shuku/52shuku-tag-014/","current":false},{"key":"t038","title":"Romansa zaman kuno","sub":"3 novel","url":"/52shuku/52shuku-tag-038/","current":false},{"key":"t088","title":"Shi Wuyi","sub":"3 novel","url":"/52shuku/52shuku-tag-088/","current":false},{"key":"t100","title":"Simulator","sub":"3 novel","url":"/52shuku/52shuku-tag-100/","current":false},{"key":"t001","title":"Somna","sub":"3 novel","url":"/52shuku/52shuku-tag-001/","current":false},{"key":"t172","title":"Zuifenglin","sub":"3 novel","url":"/52shuku/52shuku-tag-172/","current":false},{"key":"t093","title":"Bulan jatuh musim panas","sub":"2 novel","url":"/52shuku/52shuku-tag-093/","current":false},{"key":"t024","title":"Era 80-an","sub":"2 novel","url":"/52shuku/52shuku-tag-024/","current":false},{"key":"t176","title":"Fanfiksi Onmyoji","sub":"2 novel","url":"/52shuku/52shuku-tag-176/","current":false},{"key":"t181","title":"Feifei","sub":"2 novel","url":"/52shuku/52shuku-tag-181/","current":false},{"key":"t188","title":"Jing Ji","sub":"2 novel","url":"/52shuku/52shuku-tag-188/","current":false},{"key":"t040","title":"Negeri ternama","sub":"2 novel","url":"/52shuku/52shuku-tag-040/","current":false},{"key":"t140","title":"Pria kasar","sub":"2 novel","url":"/52shuku/52shuku-tag-140/","current":false},{"key":"t090","title":"Semalam belum pulang","sub":"2 novel","url":"/52shuku/52shuku-tag-090/","current":false},{"key":"t057","title":"Setelah menikah","sub":"2 novel","url":"/52shuku/52shuku-tag-057/","current":false},{"key":"t189","title":"Shuhe Gaoge","sub":"2 novel","url":"/52shuku/52shuku-tag-189/","current":false},{"key":"t116","title":"Xi Feiyun","sub":"2 novel","url":"/52shuku/52shuku-tag-116/","current":false},{"key":"t171","title":"Zuiyu Xinglan","sub":"2 novel","url":"/52shuku/52shuku-tag-171/","current":false},{"key":"t094","title":"Ada hujan deras","sub":"1 novel","url":"/52shuku/52shuku-tag-094/","current":false},{"key":"t017","title":"Beli saham (dukung pasangan)","sub":"1 novel","url":"/52shuku/52shuku-tag-017/","current":false},{"key":"t163","title":"Benci musim panas","sub":"1 novel","url":"/52shuku/52shuku-tag-163/","current":false},{"key":"t182","title":"Bing Gege","sub":"1 novel","url":"/52shuku/52shuku-tag-182/","current":false},{"key":"t161","title":"Brokoli tumis telur","sub":"1 novel","url":"/52shuku/52shuku-tag-161/","current":false},{"key":"t187","title":"Buah segar kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-187/","current":false},{"key":"t048","title":"Burung malam","sub":"1 novel","url":"/52shuku/52shuku-tag-048/","current":false},{"key":"t104","title":"Chi Xin","sub":"1 novel","url":"/52shuku/52shuku-tag-104/","current":false},{"key":"t023","title":"Cthulhu","sub":"1 novel","url":"/52shuku/52shuku-tag-023/","current":false},{"key":"t028","title":"Era 60-an","sub":"1 novel","url":"/52shuku/52shuku-tag-028/","current":false},{"key":"t004","title":"Era 70-an","sub":"1 novel","url":"/52shuku/52shuku-tag-004/","current":false},{"key":"t084","title":"Fanfiksi Bungou Stray Dogs","sub":"1 novel","url":"/52shuku/52shuku-tag-084/","current":false},{"key":"t129","title":"Fanfiksi Catatan Pencuri Makam","sub":"1 novel","url":"/52shuku/52shuku-tag-129/","current":false},{"key":"t186","title":"Fanfiksi Demon Slayer","sub":"1 novel","url":"/52shuku/52shuku-tag-186/","current":false},{"key":"t031","title":"Fanfiksi Jian Wang 3","sub":"1 novel","url":"/52shuku/52shuku-tag-031/","current":false},{"key":"t078","title":"Ge Yunqi","sub":"1 novel","url":"/52shuku/52shuku-tag-078/","current":false},{"key":"t080","title":"Haikyuu","sub":"1 novel","url":"/52shuku/52shuku-tag-080/","current":false},{"key":"t095","title":"Kayu mengikuti angin","sub":"1 novel","url":"/52shuku/52shuku-tag-095/","current":false},{"key":"t175","title":"Kuo Le tanpa es","sub":"1 novel","url":"/52shuku/52shuku-tag-175/","current":false},{"key":"t157","title":"Lan Miaomiao","sub":"1 novel","url":"/52shuku/52shuku-tag-157/","current":false},{"key":"t083","title":"Lian Zhou","sub":"1 novel","url":"/52shuku/52shuku-tag-083/","current":false},{"key":"t020","title":"Lintas dimensi","sub":"1 novel","url":"/52shuku/52shuku-tag-020/","current":false},{"key":"t007","title":"Maret musim semi abadi","sub":"1 novel","url":"/52shuku/52shuku-tag-007/","current":false},{"key":"t110","title":"Masuk ke Dinasti Qing","sub":"1 novel","url":"/52shuku/52shuku-tag-110/","current":false},{"key":"t073","title":"Menjinakkan binatang","sub":"1 novel","url":"/52shuku/52shuku-tag-073/","current":false},{"key":"t085","title":"Muncikari yang anggun","sub":"1 novel","url":"/52shuku/52shuku-tag-085/","current":false},{"key":"t166","title":"Novel ringan","sub":"1 novel","url":"/52shuku/52shuku-tag-166/","current":false},{"key":"t107","title":"One Piece","sub":"1 novel","url":"/52shuku/52shuku-tag-107/","current":false},{"key":"t134","title":"Orang superkaya","sub":"1 novel","url":"/52shuku/52shuku-tag-134/","current":false},{"key":"t118","title":"Pasukan khusus","sub":"1 novel","url":"/52shuku/52shuku-tag-118/","current":false},{"key":"t185","title":"Pejabat tinggi","sub":"1 novel","url":"/52shuku/52shuku-tag-185/","current":false},{"key":"t128","title":"Pemburu makam","sub":"1 novel","url":"/52shuku/52shuku-tag-128/","current":false},{"key":"t061","title":"Penggemar pembenci kecil","sub":"1 novel","url":"/52shuku/52shuku-tag-061/","current":false},{"key":"t026","title":"Perjalanan darat","sub":"1 novel","url":"/52shuku/52shuku-tag-026/","current":false},{"key":"t133","title":"Qi Jiu","sub":"1 novel","url":"/52shuku/52shuku-tag-133/","current":false},{"key":"t032","title":"Qian Zuo","sub":"1 novel","url":"/52shuku/52shuku-tag-032/","current":false},{"key":"t109","title":"Qing Lian","sub":"1 novel","url":"/52shuku/52shuku-tag-109/","current":false},{"key":"t125","title":"Raja cerita sampingan","sub":"1 novel","url":"/52shuku/52shuku-tag-125/","current":false},{"key":"t013","title":"Sembilan sembilan harmoni","sub":"1 novel","url":"/52shuku/52shuku-tag-013/","current":false},{"key":"t016","title":"Terhitung bebas","sub":"1 novel","url":"/52shuku/52shuku-tag-016/","current":false},{"key":"t108","title":"Tu Erting","sub":"1 novel","url":"/52shuku/52shuku-tag-108/","current":false},{"key":"t025","title":"Tuan muda Xingchuan","sub":"1 novel","url":"/52shuku/52shuku-tag-025/","current":false}];
const TAGS: string[] = ["Fanfiksi BL","Somna","ABO","Fanfiksi Harry Potter","Era 70-an","Dibenci semua orang","Disukai semua orang","Maret musim semi abadi","Fantasi oriental","Zombie","Tokoh utama uke","Tokoh utama seme","Reuni setelah lama berpisah","Sembilan sembilan harmoni","Paman kaisar kesembilan","Era 90-an","Terhitung bebas","Beli saham (dukung pasangan)","Saling seme","Xianxia","Lintas dimensi","Kultivasi","Nikah dulu, cinta kemudian","Cthulhu","Era 80-an","Tuan muda Xingchuan","Perjalanan darat","Enam kelopak ringan","Era 60-an","Membesarkan anak","Investigasi kriminal","Fanfiksi Jian Wang 3","Qian Zuo","Cerita episodik","Fanfiksi sejarah","Dua sudut pandang","Keduanya terlahir kembali","Yuri zaman kuno","Romansa zaman kuno","Dari zaman kuno ke masa kini","Negeri ternama","Fanfiksi Jujutsu Kaisen","Pemalas","Sentinel dan Guide","Kesayangan semua orang","Menimbun persediaan","Membangun infrastruktur","Balas dendam","Burung malam","Anak kesayangan langit","Jodoh yang serasi","Kehilangan ingatan","Dunia perempuan berkuasa","Tokoh wanita kuat","Wanita menyamar jadi pria","Tokoh pendukung wanita","Dunia hiburan","Setelah menikah","Juara kelas","Intrik rumah tangga bangsawan","Intrik istana","Penggemar pembenci kecil","Manga shonen","Guru dan murid","Pasangan lebih muda","Cerita era lampau","Dunia pascakiamat tandus","Benua dunia lain","Dunia lain","Merebut paksa","Dua tokoh sama-sama kuat","Aktor terbaik","Murid","Menjinakkan binatang","Wanita dewasa anggun","Setia seperti anjing","Lintas dunia cepat","Cinta pada satu orang","Ge Yunqi","Berganti peran seme","Haikyuu","Detektif","Penyelamatan","Lian Zhou","Fanfiksi Bungou Stray Dogs","Muncikari yang anggun","Tanpa pasangan","Dunia tanpa batas","Shi Wuyi","Antariksa","Semalam belum pulang","Cinta diam-diam","Pengganti","Bulan jatuh musim panas","Ada hujan deras","Kayu mengikuti angin","Kiamat","Intrik kekuasaan","Fanfiksi Detektif Conan","Kehidupan sekolah","Simulator","Musuh yang jadi kekasih","Lidah tajam","Era Republik Tiongkok","Chi Xin","Kocak","Zaman purba mitologis","One Piece","Tu Erting","Qing Lian","Masuk ke Dinasti Qing","Hangat","Nuansa Hong Kong","Fanfiksi Naruto","Tukar jiwa","Tokoh tumbal","Xi Feiyun","Memuaskan","Pasukan khusus","Metafisika","Yuri modern","Romansa modern","Manis dan dimanja","Melahirkan anak","Esports","Raja cerita sampingan","Yandere","Cinta pertama yang tak terlupakan","Pemburu makam","Fanfiksi Catatan Pencuri Makam","Siaran langsung","Cinta dan benci","Rujuk kembali","Qi Jiu","Orang superkaya","Bertani dan membangun hidup","Ujian kekaisaran","Fiksi ilmiah","Ruang dimensi pribadi","Masuk ke dunia novel","Pria kasar","Sistem","Alur sistem","Fanfiksi Impian Paviliun Merah","Mengelola usaha","Lintas drama","Lintas dunia silat","Lintas anime","Lintas film Barat","Fanfiksi Prince of Tennis","Cantik, kuat, tragis","Kuliner","Banyak tokoh","Gim daring","Dunia kerja","Licik di balik senyum","Hewan peliharaan lucu","Lan Miaomiao","Cinta penuh derita","Penuh derita","Bangsa serangga","Brokoli tumis telur","Fantasi Barat","Benci musim panas","Membaca pikiran","CEO keluarga kaya","Novel ringan","Ringan","Menyesal setelah ditinggal","Bangkit dari keterpurukan","Kehidupan kota","Zuiyu Xinglan","Zuifenglin","Liyu nomor satu","Penggoda","Kuo Le tanpa es","Fanfiksi Onmyoji","Hugo orang Paris","CEO dominan","Teman masa kecil","Dunia hiburan Korea","Feifei","Bing Gege","Identitas rahasia","Bunga di puncak (sosok dingin)","Pejabat tinggi","Fanfiksi Demon Slayer","Buah segar kecil","Jing Ji","Shuhe Gaoge","Naga","Tokoh serba hebat"];
const GENRES: string[] = ["Kuno","Modern","Fantasi","Fanfiksi","Lintas dunia","Kiamat & sci-fi","Lainnya"];
const ROWS: Row[] = [["Pada awalnya, kakak perempuan membawaku untuk melarikan diri, dan aku mengubah kakak perempuan menjadi yandere","开局师姐带我跑，我把师姐变病娇","姝茉",0,"19.126.115.55.139","260116",3656,216,"【Pahlawan wanita ganda】\n[Adik Junior Penyembuhan Putri Duyung × Kakak Senior Penggarap Pedang Jenius Yandere]\nSang Ning berdandan sebagai karakter pendukung wanita umpan meriam dan bisa pulang jika dia menindas pahlawan wanita tersebut ratusan kali. Tanpa diduga, tepat ketika dia hendak logout setelah seratus kali, sistemnya kabur!\nSebagai hiu, Sang Ning penuh dengan harta karun.\nAir matanya bisa berubah menjadi mutiara dengan khasiat penyembuhan yang mampu menolak air.\nDaging, daging, tulang, mata, rambut, dan sisik jantung semuanya adalah harta karun.\nJika Anda ingin tetap hidup di dunia keabadian sampai sistem datang menjemput Anda, Anda harus mencari seseorang untuk memeluk Anda.\nSiapa yang memiliki kaki lebih besar dari pahlawan wanita?","16_b/bkc01"],["Mereka mendengar bahwa saya adalah \"heartthrob\"","听说我是“万人迷”","莳苏晩",1,"168.126.6.64","260104",2104,146,"Pahlawan wanita \"heartthrob\" yang tidak mengenal dirinya sendiri vs. Shirokiri dan putri yang sabar\nBidang Shura pamungkas 1v8, pertarungan puncak antara orang mesum gila, saingan cinta yang saling menarik untuk menginjak-injak dan berkelahi.\nQiu Shuang tampaknya adalah gadis yang sangat biasa. Ketika dia masih muda, dia tidak menyadari konsekuensi dari sikapnya yang terlalu pengecut dan menyanjung. Buah yang matang sebelum waktunya hanya akan membusuk dan menarik serangga.\nKombinasi keindahan dan memanjakan diri adalah kesalahan terbesar di dunia.\nSiapa yang menyebarkan rumor dan melontarkan komentar sarkastik di belakang Anda?\nMengapa selalu ada beberapa potong pakaian yang hilang dari lemari saya tanpa alasan yang jelas?","04_b/bkcrr"],["Dewa Abadi, kelemahan muridmu hanyalah sebuah akting","仙君，你徒弟的弱不禁风是装的","知鱼之寻",0,"126.19.122","251017",2798,211,"Tentang master yandere yang sangat cantik dan membujuk murid-muridnya yang patuh untuk melakukan kejahatan\n[Guru orang biasa yang sakit patologis VS murid magang baik yang terlahir kembali yang mengenakan teh hijau]\nSebagai tetua dari Sekte Xuanying, Baiyun Shu seperti mata air yang tidak ada duanya di tengah angin cerah dan bulan cerah, dan merupakan tugasnya untuk melindungi masyarakat umum di dunia.\nNamun dia melepaskan budidayanya lima ratus tahun yang lalu, dipermalukan dan diejek oleh orang lain. Jiwanya mengembara ke enam alam untuk mencari sisa jiwa di dalam hatinya. Dia menyesal tidak mengungkapkan perasaannya dan hidup sendirian.\nBertemu kembali lima ratus tahun kemudian telah menjadi obsesi di hati saya.","17_b/bkbqI"],["Dia kehilangan ingatannya setelah tampil di variety show","上综艺前影后她失忆了","墨尘以言",0,"51.126.18.56","251015",1592,67,"Lembut, yandere, sakit jiwa, kelompok gila x tsundere yang kurang cinta dan lambat laun menjadi gila, bunga kaya [intinya, semua anggota kelompok gila]\n【Sorot! ! ! ! 】\n#menjadi\n#Desain karakter Xi tidak sempurna, dia benar-benar seorang yandere. Selain bersikap lembut kepada Yu, dia juga bisa dikatakan bajingan dalam aspek lain.\n# Saling serang! ! ! Kemudian serangan dan pertukaran penerimaan\n#Shuangjie, pikiran dan tubuh 1v1\nTiga tahun setelah pernikahan sesama jenis dilegalkan, variety show pasangan yang telah dipersiapkan oleh Domestic Entertainment selama dua tahun ini akhirnya akan tayang. Para penggemar sangat antusias dengan aktris akting ganda Yu Wenyu dan Xi Xiuyun, bunga yang manis dan kaya x ratu yang pantang menyerah dan keren.","15_b/bkboy"],["Menjadi berbulu yandere O","成为病娇O的毛茸茸","其叶卿卿",1,"2.168.126.11.122.64.50","251014",3324,185,"Sensitif, rendah diri, direwolf A* yandere, paranoid, lembap, usia 0, perbedaan usia 9 tahun\nSebagai pewaris Grup Ming, Ming Siyu sangat cantik, sempurna, menyendiri dan bermartabat, seperti gunung es dan teratai salju yang tak tersentuh.\nTapi dia punya dua rahasia:\nSalah satunya adalah dia mengidap penyakit aneh dan tidak akan berumur panjang;\nYang kedua adalah dia mengidap sindrom kelaparan berbulu dan akan mati jika tidak disentuh.\nDi bawah perkenalan seorang teman, Ming Siyu bertemu dengan Alpha Liu Ran yang telah dimodifikasi secara genetik oleh direwolf.\nDi ruang bawah tanah, Liu Ran memiliki sepasang telinga serigala yang lembut, ekor yang halus dan lentur, tetapi anggota tubuhnya terbungkus rantai.","14_b/bkbnO"],["Kemarin aku adalah saingan cinta, hari ini aku menjadi istriku","昨天还是情敌，今天变成了老婆","机巧少女",0,"168.126.120.122.141.139","251012",1708,102,"[Ganti+1v1+TieTie+Air Manis Cinta+Krematorium Mengejar Istri]\n[Loli kecil yang lucu x kakak perempuan yang jahat]\nJiang Xiaoyue berubah menjadi loli dan menjelajahi novel cinta tentang putri asli dan palsu.\nTak disangka, ia tak sengaja mencium rival cintanya bahkan tabrak lari.\nPada hari pertamanya melapor ke kampus.\nTanpa diduga, dia mengetahui bahwa orang tersebut sebenarnya adalah teman sekelasnya, seorang kakak perempuan yang dingin, sombong, dan jahat.\nSekarang sudah berakhir, saya akan diblokir di sudut dan dipukuli!\nTapi...kenapa dia dibawa pulang?\nTunggu, bukankah kita mencintai rival? Bagaimana kita menjadi istri?\n‎Tag konten: kota, imajinasi, kota, sistem, perjalanan waktu, perut","12_b/bkbk2"],["Hujan turun di Kota Hong Kong","港城有雨","焦糖柚茶",0,"91.168.82.126.120.122.165.70","251010",4252,175,"[Wanita muda yandere vs. burung kenari yang dingin dan menggoda/Orang ketiga dalam teks]\nDi tahun ketigaku sebagai burung kenari, aku jatuh cinta padanya.\nBos saya sangat cantik, cantik, lembut dan perhatian. Dia lulus dari sekolah bergengsi terkemuka. Kantornya menghadap pemandangan malam Victoria. Dia benar-benar nyonya Hong Kong.\nTapi dia punya tunangan.","10_b/bkbhO"],["Mengubah kelinci bertelinga lop yang tertekan menjadi gadis yang sakit-sakitan","把落难垂耳兔养成病娇了","枣骨",0,"156.82.162.126.122.50.139","250925",2963,121,"[teks h/c, Tuhan menebus, tubuh dan pikiran adalah unik satu sama lain, tidak ada laki-laki, kelompok protagonis semuanya perempuan, he]\nLena adalah kelinci bertelinga tinggi dengan garis keturunan yang sangat murni. Dia pada dasarnya pemalu dan penurut dan perlu dirawat dengan lembut.\nNamun ayahnya adalah seorang Kristen fanatik yang sangat percaya bahwa mengorbankan saudara sedarahnya akan membawa pada kehidupan kekal.\nLina, yang telah menjelma menjadi manusia, akan dikirim ke altar saat dia sudah dewasa.\nUntuk mencapai efek pengorbanan terbaik, ayahnya yang kejam mengundang banyak guru dari Agama Suci untuk mengunjunginya, hanya untuk menjadikannya pengorbanan yang lebih berkualitas.","25_b/bkaWt"],["Berapa kali bunga mawar mekar?","蔷薇几度花","墨衣染血",1,"132.126.11.37.64","220615",615,98,"“Jika saya tidak pergi ke gunung timur dalam waktu lama, bunga mawar akan mekar beberapa kali.” Awan putih masih bertebaran, bulan cerah akan menimpa siapa? ——\"Dua Puisi Kenangan Dongshan, Bagian 1\" karya Li Bai \"Kebenaran pasti akan membalas serangan putri yang sakit-sakitan (Bunga Ci) × dewa introvert yang lembut dan lembut seperti giok menerimanya (Kirim Salju).\" 1v1, di akhir tahun, reuni, gl, HE.\nSatu kalimat: Bunga mawar bermekaran, apakah aku sudah menunggu kepulanganmu?","b/bjLwb"],["Pengiriman GL","师品gl","杯中酒儿",0,"126.74.120.122.64","220531",515,36,"1v1, dia, di bawah usia 18 cp: Lembut dan Pendiam·Yujie","b/bjLnv"],["Penebusan Alternatif [lintas dunia]","另类救赎[快穿]","一身疯骨",0,"77.126.82.76.70","220423",1680,86,"#女主Hatinya sekeras batu, dia cantik dan yandere#\n#pesaing mendongeng kelas satu#\n#Prosesnya boleh, endingnya pasti dia, 1v1#\n[Ini adalah cerita tentang orang gila besar yang membesarkan orang gila kecil satu demi satu, dan akhirnya orang gila kecil yang menggabungkan ingatannya menjadi satu orang memblokir pintu rumahnya]\n(X) Sesuai tugas yang dikeluarkan Tiandao, besarkan gadis takdir yang telah melahirkan kesadaran mandiri menjadi boneka Tiandao, agar bisa kembali ke jalan takdir.\n(√) Ikuti kemauanmu sendiri untuk menentang jalan surga, mengarang cerita satu demi satu, membuat gadis-gadis takdir ini benar-benar gila, dan membebaskan mereka dari belenggu jalan surga.","b/bjKHP"],["ABO memberi Anda makan dengan tubuhnya","ABO以身饲你","晓暴",1,"126.2","220410",36654,189,"Bahkan setetes pun rasa mualnya tidak hilang. Alphax, monster yang mencari kematian, berubah menjadi Yandere, Omega yang jahat.","b/bjK4D"],["Kupu-kupu penjara","囚蝶","地山谦",0,"126.10.74.120","220406",504,8,"Gadis yandere yang jahat menyerang petualang Yu Jie\nSatu kalimat: Ikat kamu erat-erat di sisiku","b/h8mC"],["Panduan untuk menaklukkan pahlawan wanita [Puishu]","攻略女主指南[穿书]","谷雨公子",1,"126.93.11.55.139","220401",2115,99,"Protagonis perempuan yandere di novel asli vs. tokoh perempuan lucu di buku\nQian tidak melakukan apa pun dan sedang membaca novel Happy Healing. Dia mengeluh tentang nama karakter pendukung wanita. Alhasil...dia justru diutus menjadi karakter pendukung wanita yang kejam di novel!\nTapi - pahlawan wanita, kamu sangat yandere dan suasana gunung esnya tidak masuk akal! ! !","b/h8gR"],["Canghaike","沧海客","宋祁sq",0,"126","220220",362,217,"Jiwa yang kesepian tertinggal di dunia ini, bumi terguncang, darah mengalir ke sungai, komodo masuk ke dalam air, musibah menimpa sanak saudara, dan keberkahan selama sembilan generasi pada akhirnya harus terbayar.\nDalam kehidupan pertamanya, dia adalah seorang tuan muda yang bersemangat di aula leluhur. Sebuah bencana memaksanya untuk menggunakan tubuhnya sebagai pedang, dan jiwanya menjadi abadi sejak saat itu.\nDi kehidupan kedua, keluarganya hancur, dan dia menjadi kejam dan suka membunuh, mengikuti instruksi nenek moyangnya, dan menjadi semakin gila.\nDi kehidupan ketiga, dia kehilangan ingatannya dan menjadi pendeta muda yang sakit-sakitan dan lemah.\nDi kehidupan keempat, dia menepati janjinya dan tidak bisa menahan diri. Dia adalah pendiri negara yang membunuh dan menaklukkan.","b/h735"],["Heartthrob A tak mau jatuh cinta [Melalui Buku]","万人迷A不想谈恋爱[穿书]","戈云栖",1,"126.2.6.122.117.139","210922",8805,239,"Alpha heartthrob yang tidak ingin menjadi heartthrob★Peran pendukung wanita yang kejam Yandere Omega\n[ABO tidak konvensional, wanita A tidak memiliki organ]\nSetelah kematian Ning Xi, dia melakukan perjalanan ke dalam novel ABO satu-ke-banyak tentang cinta pada saat yang sama, dan menjadi pahlawan wanita Alpha yang menggetarkan hati dalam buku tersebut.\nOmega mana pun yang muncul di novel akan jatuh cinta padanya jika mereka mencium feromonnya.\nNing Xi: Jangan mencintaiku, tidak akan ada hasilnya. Jatuh cinta hanya buang-buang waktu, jangan dibicarakan!\nSegera, Ning Xi bertemu Yu Qingxue, pahlawan wanita kejam dalam novel, dan menemukan bahwa Yu Qingxue, sebagai Omega, tidak tertarik padanya.\nNing Xi: Omega ini bisa berkembang menjadi teman~","pm/h54h"],["Dia adalah jenis kecantikan ketiga","她是第三种绝色","天在水",0,"126.139","210618",14161,270,"[Gadis palsu yang lemah dan bodoh, gadis yang sangat lembut dan keras kepala (Lu Yinxi) x gadis palsu yang dingin dan pantang menyerah, gadis kedua yang benar-benar sakit, centil dan jahat (Jian Qing)]\n1]\nKetika Lu Yinxi bangun, dia mendapati dirinya berpakaian seperti pahlawan wanita umpan meriam dalam novel.\nPeran pendukung perempuan adalah burung kenari yang dipungut oleh penjahat, lemah dan cuek, lugu dan tidak berbahaya, seperti bunga pengelak, melekat erat pada penjahat.\nPenjahatnya, Jian Qing, sesuai dengan namanya, dingin dan jauh, seperti salju tipis di dahan, dengan sedikit kesuraman di sudut alis dan matanya. Dia adalah sampah sopan yang harus membalas amarahnya. Dia akan melakukan apapun untuk mencapai tujuannya, dan akhirnya berakhir dengan akhir yang menyedihkan.","pm/h44A"],["Ke dalam gambar","入画","宋祁sq",0,"126.53","210308",1758,179,"Jiwa yang kesepian tertinggal di dunia ini, bumi terguncang, darah mengalir ke sungai, komodo masuk ke dalam air, musibah menimpa sanak saudara, dan keberkahan selama sembilan generasi pada akhirnya harus terbayar.\nSaat kami pertama kali bertemu, dia adalah seorang polisi wanita yang jatuh dari langit dan bisa bermain tongkat dengan bebas, tapi dia selalu mengatakan bahwa dia lembut dan lemah. Su Jinghan mengertakkan giginya setiap kali sampai dia mendengar ceritanya dan mendengar tentangnya selama ribuan tahun terakhir.","pm/h2x"],["Bajingan teratas [pakai cepat]","顶级渣女[快穿]","水甚君",1,"126.76.141","210125",6787,368,"Setelah terikat pada sistem, Zhan Qinghuan menghabiskan setiap hari dalam ketakutan akan peringatan tentang runtuhnya karakternya. Tak hanya itu, ia juga terpaksa menjadi bajingan.\nUntuk memenuhi keinginan pemilik aslinya yang tidak terpenuhi, atau karena niat jahat sistem, dia ingin memenangkan hati target... dan membuang mereka.\nTapi target di dunia ini gila dan yandere, dan dia selalu merasa hati kecilnya tidak tahan.\nSistem: Saya akan memberi Anda jari emas, jangan takut.\nZhan Qinghuan: Jika ada yang datang, warnanya putih dan hitam. Sebelum tugas selesai, saya akan dimakan kering dan dibersihkan QAQ\nSistem: Oh, bukankah ini bagus?\nZhan Qinghuan :? ? ?\nInstruksi khusus:\nSatu kalimat: Aku bukan bajingan, aku orang jahat (tersenyum)","h1Xi"],["Cinta pertama GL dari adik perempuan junior yandere","病娇师妹们的白月光GL","酒家人",0,"126","210123",7018,114,"Di ruang bawah tanah yang gelap dan sempit, Yun Wan, mantan orang nomor satu di Sekte Abadi, diikat dengan rantai besi. Pada saat ini, berdiri di depannya adalah pemimpin baru dari Sekte Abadi, yang juga merupakan mantan adik perempuan junior keduanya.\nAdik perempuan kedua yang ingin bergantung pada Yun Wan ketika dia masih kecil tumbuh dan jatuh ke pelukan orang lain. Orang ini diusir dari gerbang gunung, jadi adik perempuan kedua membencinya dengan sepenuh hati.","h1VT"],["Menikah dulu lalu jatuh cinta dengan putri kucing putih","和白猫公主先婚后爱","六出轻吕",0,"126.18.37.141","201116",3762,258,"Drama Yandere White Cat Princess X dengan Psikiater Permaisuri, 1v1\nRutinitas sehari-hari memelihara kucing yang saling menyerang dan memihak satu sama lain\nPada tahun kelima perjalanan waktu Liu Fenyun, dia menjadi permaisuri wanita yang dikirim ke luar negeri untuk dinikahi.\nPada malam pernikahan mereka, dia menemukan bahwa istri barunya sebenarnya adalah seekor kucing putih besar!\nSaat pertama kali aku menikah\nLiu Fenyun, yang belum pernah memelihara kucing: Ini adalah ujian bagi saya.\nsuatu hari setelah menikah\nMenatap putri kucing putih yang menunggu malam yang baik, Liu Fengyun tiba-tiba bertanya: \"Yang Mulia, bisakah Anda berubah menjadi kucing dan biarkan saya menggosok bulu Anda?\"\nPutri Kucing Putih: \"...\"\nDia menendang budak kucing itu dari sofa.","h1v0"],["Pahlawan wanita lebih memilihku [Puishu]","女主她偏爱我[穿书]","福宠宠",1,"126.139","200927",5529,132,"Begitu dia melakukan perjalanan melintasi waktu, dia menjadi peran pendukung wanita umpan meriam.\nSaya pikir saya hanya perlu mewaspadai protagonis laki-laki, tetapi pada akhirnya saya benar-benar dimakan oleh pahlawan wanita...\nMelihat 'Bai Qie Hei' yang menempel padanya, Shang Nian tampak bingung.\nSepertinya ada yang salah dengan plot ini...?\n\"Bingung dan terpaksa diserang drama X yandere\"\n[Catatan penting: Tidak ada hubungan darah antara Gong dan Shou, dan mereka bukan saudara secara hukum. 】\nSatu kalimat: Saya secara tidak sengaja dimakan dan dibersihkan oleh pahlawan wanita tersebut","h0VN"],["Bepergian dengan cepat untuk orang yang dituju","快穿之为了目标人物","SURSTKL",1,"126.76.122.141","200910",3031,113,"Sebagai penjelajah cepat dari ruang sistem, yang perlu dilakukan Ning Yiyi hanyalah menyelesaikan misi utama. Namun beberapa misi utama terlalu memalukan, um, terlalu sulit, jadi biasanya saat ini kamu hanya bisa membeli props untuk membantu menyelesaikan misi utama!\nDi dunia pertama, atribut tersembunyi karakter target adalah serangan yandere. Untuk menggulingkan target, sistem bersusah payah untuk membiarkan Ning Yiyi, tuan rumah tanpa penyesalan, mendekati pahlawan wanita sesuai dengan atribut bujukan dan menggulingkan pahlawan wanita tersebut. Tapi pahlawan wanita, bisakah kamu berhenti menciumku sepanjang waktu! Apakah kamu tidak lelah jika melakukan ini setiap hari?\nDi dunia kedua, Ning Yiyi berubah menjadi pahlawan Teratai Putih.","h0M8"],["Hanya dia yang tahu","只有她知道","南樵渔人",0,"126.122.99","200824",4932,207,"Anggur dikatakan asam jika tidak bisa dimakan, tetapi Lin Chumu memakannya, dan rasanya manis sekali!\nSemua orang mengatakan bahwa Zhou Kecen adalah orang yang pendiam, jahat, paranoid, dan pemberontak. Hanya Lin Chumu yang tahu betapa lembutnya dia.\nPemberontak, yandere, anjing gila x gadis cantik yang lembut dan pemalu\nPlum hijau kecil, budidaya, hewan peliharaan yang manis\nLin Chumu menyaksikan tanpa daya saat Zhou Kecen tumbuh dari kecil menjadi besar.\nAku bersedia menemanimu sampai ke ujung dunia\nSaya ingin membuat kayu bakar, beras, minyak, garam, saus, cuka dan teh bersama Anda\nSetelah pertukaran jiwa, diketahui bahwa ratu bayangan dingin adalah roh yang melekat\nDia adalah seorang heartthrob dengan banyak kata-kata indah dan diserang oleh wajahnya yang mulia dan dingin.","h0Ej"],["Menangkap penjahat palsu [lintas dunia]","攻略了假反派[快穿]","酒窝动人",1,"126.74.76.122.141","200821",12310,223,"Kepribadian yang tidak ramah, jahat, kejam, dan anti-sosial.\nIni adalah lambang dari semua penjahat.\nLu Yan bersiap untuk ketakutan, tapi kejutan itu datang terlalu cepat.\nPerlindungan dari kekurangan, memanjakan, kelembutan, dan kelaparan kulit.\nIni adalah dukungan dari penjahat yang ditemui Lu Yan.\nDunia 1: \"Gadis Yandere","h0DO"],["Berhasil menangkap saudara perempuan yang dijinakkan","成功捕获家养妹妹一只","黎明见月",0,"126","200604",2545,90,"[Adik dengan temperamen buruk yang sedikit yandere* Kakak yang sedikit lucu dan logis]\nJi Yiyi tetap melajang selama dua puluh enam tahun secara rasional. Aku belum belajar apa itu cinta. Hingga ia ditekan dan dipukuli oleh adiknya.\n(2) Delapan bab pertama adalah kenangan. Bisa melompat. Bab 8 dari teks utama terbuka.\nPra-koleksi \"Der Spiegel\"\nCermin adalah seorang yatim piatu.\nKemudian suatu hari kerabatnya datang ke rumahnya dan memberitahunya bahwa dia adalah makhluk gaib dan bisa menyalurkan roh.\n? Apakah menurut Anda saya mempelajari pandangan ilmiah sosialis dalam 24 tahun dengan sia-sia?\nMing·Jingjing·Jing mengatakan bahwa dia tidak percaya sepatah kata pun.\nSampai dia memecahkan kasusnya dan melihat hantu, bermimpi dengan hantu, dan benar-benar menangkap orang jahat itu!","hzNy"],["Wanita ini berani menggoda dan menikah","本小姐敢撩敢娶","口袋妞",0,"126.74","200511",8644,135,"[Wanita Yandere×wanita dingin]\nYan Zhongyao tidak pernah membayangkan bahwa suatu hari dia akan dibawa kembali ke keluarga Yan, dan putri tidak sah dari keluarga Yan yang tinggal di jalanan semalaman akan memiliki sebuah keluarga.\nSejak saat itu, dia memiliki ayah yang menyayanginya, ibu tiri yang menyayanginya, saudara laki-laki yang menyayanginya, dan... tunangan?\nRumor: Orang tuaku pasti melakukan kesalahan! Saya seorang wanita Jiao'e, bagaimana saya bisa mendapatkan seorang istri?\nAyah : Putriku yang baik, harap bersabar. Kakak laki-laki Anda yang tidak memuaskan melarikan diri dari pernikahan, dan mertua tidak mampu menyinggung perasaannya. Kamu bisa menyalahkan saudaramu, dan kamu bisa membawanya kembali di masa depan.\nIbu tiri: Benar.","hzA6"],["Kegagalan dalam balas dendam menyebabkan serangan GL","复仇不成反被攻gl","议棋",1,"126","200330",6523,296,"Berpura-pura menjadi pengecut dan berpura-pura menjadi yandere generasi kedua yang kaya dan miskin Gong (Guo Qi) × Shou (Zhuang Yan), seorang dokter hantu yang dingin di luar dan panas di dalam\nTidak ada kata terlambat bagi seorang pria untuk membalas dendam setelah tiga belas tahun, jadi Zhuang Yan memutuskan untuk memulai dengan Guo Qi.\nSebelum balas dendam:\nGuo Qi: Dr.Zhuang adalah malaikat berbaju putih! (Mata Bintang.jpg)\nZhuang Yan: Cepat atau lambat biarkan dia menangis seirama.\nN hari balas dendam:\nGuo Qi: (⊙o⊙)...Siapa sangka Dr.Zhuang akan sangat kurus (membuat dua lengkungan besar dan berlebihan di dadanya)\nZhuang Yan: (menamparnya) Saya benar-benar ingin membunuh gangster wanita ini!\nBalas dendam N+N hari:","hzuD"],["Tokoh pendukung wanita kulit putih dan kulit hitam lebih menyukaiku [Puishu]","白切黑女配偏爱我[穿书]","路飞飞",0,"126.55.139","191223",8904,227,"Wang SaSa entah kenapa berhasil membaca buku itu, dan dengan linglung dia mengambil alih pahlawan wanita Tan Yixuan, yang masih berupa bunga putih kecil.\nBelakangan dia menyadari bahwa ini bukanlah bunga putih kecil.\nIni jelas merupakan bunga pemakan manusia yang memakan manusia tanpa memuntahkan tulangnya!\nBukan saja 'piranha' itu bukan manusia, dia juga licik dan yandere. Dia langsung memeluknya, meraih lehernya dan berteriak: \"Jangan tinggalkan aku, oke?\"\nWang SaSa merasakan kekuatan di lehernya dan menguatkan dirinya: \"Oke, oke! Oke, oke! Lepaskan! Semuanya mudah untuk didiskusikan!\"\nAsah otak cinta diri vs. serangan licik yandere\nSatu kalimat: Ringkasan: Kisah ini adalah kisah yang tidak disukai Tan Yixuan. Bagi Wang SaSa, itu hanya masalah menjemput seorang wanita muda untuk pulang.","hyFa"],["Perjalanan Cepat: Penjahat Profesional","快穿之反派专业户","Kleine",0,"126.76","191123",4558,61,"Sebelum dipukul dan dibunuh, Su Zifu adalah aktris kelas tiga. Setelah dipukul dan dibunuh, dia menjadi penjahat wanita yang ditakuti semua orang di dunia.\nNamun rasa takut saja tidak cukup, kamu juga harus mendapatkan cinta sejati dari putra pesawat untuk memperpanjang umurmu.\nSingkatnya, ini adalah kisah seorang profesional Stockholm. Juga dikenal sebagai ahli emosi Kuai Wen, si pengganggu profesional Kuai Wen, dan bagaimana yandere Kuai Wen dibesarkan...\nDunia pertama: Pemimpin Kultus Iblis x Kuali Kecil yang Miskin (Selesai)\nDunia kedua: patogen apokaliptik x orang miskin yang selamat (selesai)\nSu Zifu: Sebagai penjahat, yang Anda tangkap adalah hati manusia.","hyoE"],["Sentuh tulang GL","摸骨gl","兮木萧萧",0,"77.126.120.170","190722",5801,12,"Gadis buta Gu Yuebai diculik.\nDi ruang rahasia yang gelap,\nBertemu dengan \"gadis bisu\" yang juga diikat,\nNamun, sebelum dia bisa merasakan simpati, pria itu sudah mengulurkan cakarnya ke arahnya…\nSeks yandere dingin x seks gadis buta yang lembut\nMenyentuh tulang ini bukanlah tulang itu","ha5"],["Anda tidak pernah tahu apa yang dipikirkan sang pahlawan wanita","你永远也不知道女主在想啥","小奶布",1,"126.76.138.142","190602",11949,48,"Xibei menyetujui sistem itu hanya untuk bersenang-senang, tapi dia bertemu dengan seorang yandere di dunia pertama. Saat memasuki dunia ketiga, dia merasakan ada yang tidak beres dan ingin pulang. Namun, sistem hanya mengatakan bahwa dia tidak akan diizinkan pulang sampai dia menyelesaikan tugasnya. Itulah kisah anak nakal (palsu) yang ditiduri dengan baik oleh seorang yandere (asli)\nLatar Belakang: Teknologi sudah sangat maju, dan proyeksi holografik berkembang pesat. Ada mobil elektromagnetik di jalanan, dan orang-orang juga memiliki proyeksi holografik satu sisi ketika berbicara.","hwa1"],["Terjebak menjadi pahlawan wanita cinta pertama [lintas dunia]","穿成女主白月光[快穿]","言昼",1,"126.6.76.122.117.127","190430",17464,111,"Su Shuang manis dan genit, dengan kandungan gula super tinggi!\nSang protagonis memiliki atribut yang berdebar-debar dan berfokus untuk menunjukkan kasih sayang selama seratus tahun tanpa ragu-ragu.\nSemakin Anda pergi ke belakang, semakin konyol jadinya. Ini sangat menyegarkan dan sangat manis. Itu dijatuhkan secara acak di Shura Field.\nSetelah kematian Yan You, dia terikat pada sistem penyelamatan pahlawan wanita, dan dia akan berubah menjadi Bai Yueguang, bajingan di berbagai dunia kecil, dan DIA dengan pahlawan wanita yang tidak bisa mendapatkan apa yang diinginkannya.\nDunia yang ditentukan:\nDunia 1: Heartthrob pengontrol payudara vs. pahlawan wanita yandere yang menginginkan pembesaran payudara demi cinta√\nDunia 2: Sampah alami yang terobsesi dengan uang vs.","hvFV"],["Kehidupan bahagia dengan imbalan 185 kematian tragis","185次惨死换来的幸福生活","伊憔悴",1,"126.102.120","190314",6778,57,"Begitu angin emas dan embun giok bertemu, mereka akan menang, dan ada banyak orang di dunia.\nSulit untuk sakit, bunga lili beracun, dan tidak ada jalan kembali dalam kehidupan ini.\nKisah cinta nakal di kampus, serangan yandere gila × binatang buas dan penderita lidah ganas.\nShou kecil yang malang akhirnya mengalami titik balik setelah 185 kematian dan kelahiran kembali yang tragis. Bisakah Yandere Gong belajar mencintai seseorang dengan benar? Bisakah hantu Shou akhirnya mencapai hasil yang benar dan mati secara alami?\n[Panduan Kelangsungan Hidup]:\n1. Ketika dia menggunakan pernyataan tidak aman seperti \"mengapa\" atau \"bisakah itu terjadi\", peringatan tingkat tiga: peluk dia secara langsung, peluk dia secara langsung dan kuat.\n2. Jangan mencoba melarikan diri!","hu2q"],["Sakit parah","病入膏肓","言竹",0,"126.154.74.120.56","181220",5712,67,"Matanya, hidungnya, mulutnya, lehernya, tulang selangkanya, segala sesuatu yang tidak diketahui tentangnya...\nIni adalah kisah tentang seseorang yang diam-diam jatuh cinta pada seorang dewi, namun entah bagaimana berubah menjadi yandere dalam perjalanannya.\nDeskripsi:\nDewi Kakak Kerajaan Gunung Es × Gadis Yandere, 1v1, DIA,\nTokoh utamanya adalah seorang cabul, di tempat kerja pada tahap awal, di industri hiburan pada tahap selanjutnya, dan dalam drama utama.","hsBz"],["Cara memecahkan GL ketika pahlawan penjahat berubah menjadi jahat","反派女主黑化怎么破GL","不卷毛",0,"126.49.75","170224",6126,28,"Nan Xiaoyi hanya memiliki satu tujuan memasuki buku ini, yaitu untuk mengangkat penjahat dengan tegak, membesarkan pahlawan wanita dengan baik, menjauh dari pahlawan, dan kemudian menemukannya sebagai manusia anjing…","7612"]];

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
const GS: number[] = [4,6,2,1,5,4,1,4,0,1,4,5,1,4,6,4,4,6,4,6,4,4,4,1,4,6,6,6,4,4,1,4,4,1,1,6];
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
