// טוען את נתוני התוצרים מ-works.js בלי דפדפן
import {readFileSync} from 'node:fs';import vm from 'node:vm';
export const load=()=>vm.runInNewContext(readFileSync(new URL('../works.js',import.meta.url),'utf8')+';({KIND,SRC,WORKS,CHECKED})');
