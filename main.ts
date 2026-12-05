import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const story = `Di panti wreda, tiap Pak Maman memukul kasur tua dengan rotan, debu kapuk di sinar matahari membentuk siluet mimpi terakhir pemiliknya. Dari serambi, Bu Ratna—lansia bisu yang selalu mendekap bantal biru kempis berkerak garam—turun menyodorkan bantal kerasnya.

Saat ditepuk sekali, kabut kapuk tipis naik membentuk punggung pemuda bertopi pelaut di pagar kapal, namun runtuh separuh sebelum menoleh; tangan Bu Ratna menggapai udara kosong.

Perawat merobek bantal itu, membuang gumpalan kapuk kelabu yang membatu ke tong sampah, lalu mengisinya kapuk baru—namun saat ditepuk, hanya debu hampa tak berbentuk yang terbang. Maman memungut lagi gumpalan lama itu. Sebelum sinar senja habis, jemarinya menyisir sabar tiap simpul serat lengket air mata hingga mekar selembut awan dan menjahitnya kembali. Saat Bu Ratna menepuknya di cahaya jingga, kepulan perak membubung utuh: sang pelaut berbalik tersenyum, menempelkan kening ke punggung tangan ibunya, lalu luruh lembut saat Bu Ratna memejamkan mata.`;

writeFileSync(`${out}/entry.txt`, story, 'utf8');
