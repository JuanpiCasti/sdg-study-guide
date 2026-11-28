/** Términos de los complementos de la cursada (no son del libro). */
import type { Termino } from './types';

const CR = '/cursada/creditos/';
const TA = '/cursada/tasas-equivalentes/';
const BA = '/cursada/balance/';

export const glosario: Termino[] = [
	{ termino: 'Sistema francés', def: 'Sistema de amortización de cuota constante: al principio la cuota es casi todo interés y al final casi todo capital. Es el que usa el libro.', href: CR, cursada: 'Crédito francés' },
	{ termino: 'Sistema alemán', def: 'Sistema de amortización con devolución de capital constante: la cuota baja con el tiempo porque el interés se calcula sobre un saldo cada vez menor.', href: CR },
	{ termino: 'Sistema americano', def: 'Sistema en el que durante el préstamo solo se pagan intereses y todo el capital se devuelve en la última cuota.', href: CR },
	{ termino: 'Saldo de la deuda', def: 'Capital que falta devolver al final de cada período. El interés de cada cuota se calcula sobre el saldo al inicio del período.', href: CR },
	{ termino: 'Tasa nominal anual (TNA)', def: 'Tasa anual proporcional: se divide por la cantidad de capitalizaciones para obtener la tasa efectiva de cada subperíodo. No mide lo que realmente rinde o cuesta el dinero en un año.', href: TA, cursada: 'TNA' },
	{ termino: 'Tasa efectiva', def: 'Tasa que realmente rinde o cuesta el dinero en un plazo, con la capitalización incluida. La efectiva anual se abrevia TEA.', href: TA, cursada: 'TEA' },
	{ termino: 'Tasas equivalentes', def: 'Tasas de distinto plazo que producen el mismo monto final: (1 + i_mensual)¹² = 1 + TEA.', href: TA },
	{ termino: 'Capitalización', def: 'Incorporación de los intereses al capital para que, a partir de ahí, también generen intereses.', href: TA },
	{ termino: 'Balance', def: 'Estado contable que muestra, a una fecha, lo que tiene la empresa (activo) y cómo lo financió (pasivo y patrimonio neto). También se llama estado de situación patrimonial.', href: BA },
	{ termino: 'Ecuación contable', def: 'Activo = Pasivo + Patrimonio neto. Todo lo que la empresa tiene fue financiado por terceros o por los dueños.', href: BA },
	{ termino: 'Activo corriente', def: 'Bienes y derechos que se espera convertir en dinero o consumir dentro de los 12 meses: caja, bancos, clientes, inventario.', href: BA },
	{ termino: 'Pasivo corriente', def: 'Deudas que vencen dentro de los 12 meses: proveedores, deudas bancarias de corto plazo, sueldos e impuestos a pagar.', href: BA },
	{ termino: 'Patrimonio neto', def: 'Parte del activo que pertenece a los dueños: activo menos pasivo, o capital más resultados acumulados.', href: BA, cursada: 'PN' },
	{ termino: 'Razón de autonomía', def: 'Patrimonio neto dividido por el activo: qué parte del activo financian los dueños. Es un ratio de estructura, no de rentabilidad.', href: BA },
];
