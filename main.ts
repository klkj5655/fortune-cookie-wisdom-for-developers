// Entry for make.fun u-gentle-koala-60-fortune-cookie-wisdom-for-developers-025ccf44 (Fortune Cookie Wisdom for Developers).
// Node 22, standard library only. Writes the single entry line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from 'node:fs';
const LINE = "Senior dev wisdom: the bug you can't reproduce is now a feature with unclear documentation.";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, LINE + "\n", 'utf8');
console.log(`wrote entry.txt (${LINE.length} chars)`);
