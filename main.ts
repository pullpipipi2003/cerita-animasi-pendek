import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });

const story = `Di bukit teh berkabut, Pak Tirta memangkas awan mini di pot gerabah dengan gunting kuningan. Saat ia menyiram deretan awan putih empuk, Genta—bocah kurus penuh memar—menyelinap dari semak, melewati semua pot putih jinak, lalu menyambar pot buangan di pojok: bibit mendung hitam bergerigi yang menyengat lengannya dengan kilat kuning dan butiran es.

Tirta menyambar sarung tangan kulit dan menyusuri jejak es mencair ke tungku bata tua di terik kemarau.

Di balik lengkung bata, langkahnya terhenti. Genta menggigil bertelanjang dada setelah membalutkan kaus robeknya ke pot retak itu. Dekat bara ranting yang nyaris padam, ia membiarkan kilat menyengat buku jarinya sambil terus meniupkan uap hangat dari kaleng air ke gumpalan hitam yang gemetar. Perlahan duri mendung melunak jadi kabut jingga senja, lalu turun melingkar mengompres pipi bengkak Genta. Tirta urung masuk; ia menaruh seikat kayu kering dan dua roti hangat di ambang tungku, lalu pulang di bawah bintang.`;

writeFileSync(`${out}/entry.txt`, story, 'utf8');
