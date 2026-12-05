import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const story = `Air pasang sudah semata kaki di ruang tamu Mak Sari. Kasur dan kompornya bertengger di atas menara bata merah; riak keruh memantulkan cahaya bohlam ke plafon.

Saat badai menerjang, Damar berjas hujan kuning menambatkan sampan di teras dan menundukkan tubuh tingginya melewati kusen pintu biru pudar, membujuk ibunya pergi. Mak Sari bergeming; jempolnya mengusap tiga garis pensil di kusen itu—Ayu 4, Ayu 5, Ayu 6—yang berhenti setinggi pinggang.

Ombak hitam mendadak menerobos masuk, meruntuhkan bata penyangga meja dan naik nyaris menjilat garis Ayu 4. Damar menarik lengan ibunya, namun Mak Sari menyambar linggis besi di atas lemari, menghunjamkannya ke celah tembok, lalu mengejan hingga paku-paku menjerit lepas dan papan kusen itu tercongkel utuh.

Damar tertegun, lalu melepas jas hujan kuningnya untuk membungkus papan berserpih itu di pangkuan ibunya. Diguyur hujan deras, Mak Sari naik ke sampan tanpa menoleh lagi ke rumah yang bohlamnya bergoyang sejengkal di atas air.`;

writeFileSync(`${out}/entry.txt`, story, 'utf8');
