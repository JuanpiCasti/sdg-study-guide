/**
 * Registro del glosario: un archivo por capítulo en ./glosario/capNN.ts.
 * Si un término aparece en más de un capítulo, queda la primera definición.
 */
export type { Termino } from './glosario/types';
import type { Termino } from './glosario/types';
import { glosario as base } from './glosario/cap01-15';
import { glosario as c02 } from './glosario/cap02';
import { glosario as c03 } from './glosario/cap03';
import { glosario as c04 } from './glosario/cap04';
import { glosario as c05 } from './glosario/cap05';
import { glosario as c06 } from './glosario/cap06';
import { glosario as c07 } from './glosario/cap07';
import { glosario as c08 } from './glosario/cap08';
import { glosario as c09 } from './glosario/cap09';
import { glosario as c10 } from './glosario/cap10';
import { glosario as c11 } from './glosario/cap11';
import { glosario as c12 } from './glosario/cap12';
import { glosario as c13 } from './glosario/cap13';
import { glosario as c14 } from './glosario/cap14';
import { glosario as c16 } from './glosario/cap16';
import { glosario as c17 } from './glosario/cap17';
import { glosario as c18 } from './glosario/cap18';
import { glosario as c19 } from './glosario/cap19';
import { glosario as cursada } from './glosario/cursada';
import { glosario as cuEntorno } from './glosario/cursada-entorno';
import { glosario as cuContable } from './glosario/cursada-contable';
import { glosario as cuValuacion } from './glosario/cursada-valuacion';
import { glosario as cuPractica } from './glosario/cursada-practica';

const todos: Termino[] = [...base, ...c02, ...c03, ...c04, ...c05, ...c06, ...c07, ...c08, ...c09, ...c10, ...c11, ...c12, ...c13, ...c14, ...c16, ...c17, ...c18, ...c19, ...cursada, ...cuEntorno, ...cuContable, ...cuValuacion, ...cuPractica];
const vistos = new Set<string>();
export const glosario: Termino[] = todos.filter((t) => {
	const k = t.termino.toLowerCase();
	if (vistos.has(k)) return false;
	vistos.add(k);
	return true;
});
