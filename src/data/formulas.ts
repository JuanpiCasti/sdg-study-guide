/**
 * Registro de fórmulas: un archivo por capítulo en ./formulas/capNN.ts.
 * Las usan las páginas (<Formula id="…" />) y la hoja de fórmulas.
 * Notación: coma decimal en KaTeX con {,}.
 */
export type { FormulaDef, Variable } from './formulas/types';
import type { FormulaDef } from './formulas/types';
import { formulas as c01 } from './formulas/cap01';
import { formulas as c02 } from './formulas/cap02';
import { formulas as c03 } from './formulas/cap03';
import { formulas as c04 } from './formulas/cap04';
import { formulas as c05 } from './formulas/cap05';
import { formulas as c06 } from './formulas/cap06';
import { formulas as c07 } from './formulas/cap07';
import { formulas as c08 } from './formulas/cap08';
import { formulas as c09 } from './formulas/cap09';
import { formulas as c10 } from './formulas/cap10';
import { formulas as c11 } from './formulas/cap11';
import { formulas as c12 } from './formulas/cap12';
import { formulas as c13 } from './formulas/cap13';
import { formulas as c14 } from './formulas/cap14';
import { formulas as c15 } from './formulas/cap15';
import { formulas as c16 } from './formulas/cap16';
import { formulas as c17 } from './formulas/cap17';
import { formulas as c18 } from './formulas/cap18';
import { formulas as c19 } from './formulas/cap19';
import { formulas as cursada } from './formulas/cursada';
import { formulas as cuEntorno } from './formulas/cursada-entorno';
import { formulas as cuContable } from './formulas/cursada-contable';
import { formulas as cuValuacion } from './formulas/cursada-valuacion';
import { formulas as cuPractica } from './formulas/cursada-practica';

export const formulas: FormulaDef[] = [...c01, ...c02, ...c03, ...c04, ...c05, ...c06, ...c07, ...c08, ...c09, ...c10, ...c11, ...c12, ...c13, ...c14, ...c15, ...c16, ...c17, ...c18, ...c19, ...cursada, ...cuEntorno, ...cuContable, ...cuValuacion, ...cuPractica];

const ids = new Set<string>();
for (const f of formulas) {
	if (ids.has(f.id)) throw new Error(`Id de fórmula duplicado: ${f.id}`);
	ids.add(f.id);
}

export const formulaById = (id: string) => {
	const f = formulas.find((x) => x.id === id);
	if (!f) throw new Error(`Fórmula desconocida: ${id}`);
	return f;
};
