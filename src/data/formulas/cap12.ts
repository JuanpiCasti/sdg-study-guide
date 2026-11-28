/** Fórmulas del capítulo 12 (Las inversiones del proyecto). Ids con prefijo c12-. */
import type { FormulaDef } from './types';

const CAL = '/estudio-financiero/inversiones/calendario-de-inversiones/';
const KT = '/estudio-financiero/inversiones/capital-de-trabajo/';

const G_CAL = 'Calendario de inversiones';
const G_KT = 'Capital de trabajo';

export const formulas: FormulaDef[] = [
	// ---------- Calendario de inversiones ----------
	{
		id: 'c12-capitalizacion',
		nombre: 'Capitalización de las inversiones previas a la puesta en marcha',
		tex: "I_{0'} = \\sum_{m=0}^{M} I_{-m}\\,(1+i_p)^{m}",
		variables: [
			{ s: 'I_{-m}', d: 'desembolso realizado m períodos antes de que el proyecto quede listo para operar' },
			{ s: 'i_p', d: 'costo de capital expresado en el período del calendario (mensual, si el calendario es mensual)' },
			{ s: 'M', d: 'períodos entre el primer desembolso y la puesta en marcha' },
			{ s: "I_{0'}", d: 'inversión valorizada (activada) en el momento 0′' },
		],
		regla: "La diferencia entre I₀′ y la suma simple de los desembolsos es el costo de oportunidad de los recursos inmovilizados antes de operar.",
		tema: CAL,
		grupo: G_CAL,
	},
	{
		id: 'c12-van-hoy',
		nombre: 'VAN expresado hoy a partir del VAN en cero prima',
		tex: "VAN_{0} = \\dfrac{VAN_{0'}}{(1+i)^{k}}",
		variables: [
			{ s: "VAN_{0'}", d: 'VAN expresado en el momento en que el proyecto queda listo para operar (inversiones capitalizadas)' },
			{ s: 'VAN_{0}', d: 'VAN expresado hoy (inversiones y flujos descontados)' },
			{ s: 'k', d: 'períodos entre hoy (0) y la puesta en marcha (0′)' },
			{ s: 'i', d: 'tasa de costo de capital' },
		],
		regla: 'Los dos VAN llevan a la misma decisión: son el mismo resultado expresado en dos momentos distintos.',
		tema: CAL,
		grupo: G_CAL,
	},
	// ---------- Capital de trabajo ----------
	{
		id: 'c12-ct-contable',
		nombre: 'Capital de trabajo por el método contable',
		tex: 'CT = AC - PC',
		variables: [
			{ s: 'AC', d: 'activos circulantes: saldo óptimo de efectivo, cuentas por cobrar y existencias' },
			{ s: 'PC', d: 'pasivos circulantes de carácter permanente: crédito de proveedores y préstamos de corto plazo' },
		],
		regla: 'Recomendado solo en el estudio de perfil (excepcionalmente en prefactibilidad), con relaciones observadas en empresas similares.',
		tema: KT,
		grupo: G_KT,
	},
	{
		id: 'c12-ict-desfase',
		nombre: 'Inversión en capital de trabajo por el método del periodo de desfase',
		tex: 'ICT = \\dfrac{Ca}{365}\\cdot n_d',
		variables: [
			{ s: 'ICT', d: 'inversión en capital de trabajo' },
			{ s: 'Ca', d: 'costo de operación anual' },
			{ s: '\\tfrac{Ca}{365}', d: 'costo de operación diario (con un costo mensual se divide por 30)' },
			{ s: 'n_d', d: 'días de desfase: desde el primer pago de los insumos hasta el cobro de la venta' },
		],
		regla: 'Ignora los ingresos del período (tiende a sobrestimar) y trabaja con promedios (no capta la estacionalidad).',
		tema: KT,
		grupo: G_KT,
	},
	{
		id: 'c12-deficit-maximo',
		nombre: 'Inversión en capital de trabajo por el método del déficit acumulado máximo',
		tex: 'ICT = \\max_{m}\\left(-S_m\\right), \\qquad S_m = \\sum_{\\tau=1}^{m}\\left(Y_\\tau - E_\\tau\\right)',
		variables: [
			{ s: 'Y_\\tau', d: 'ingresos efectivamente cobrados en el mes τ' },
			{ s: 'E_\\tau', d: 'egresos efectivamente pagados en el mes τ' },
			{ s: 'S_m', d: 'saldo acumulado al final del mes m' },
			{ s: 'ICT', d: 'inversión en capital de trabajo: el mayor déficit acumulado' },
		],
		regla: 'Aunque después el déficit se achique o el saldo pase a positivo, la inversión no disminuye: el desfase entre cobros y pagos sigue existiendo.',
		tema: KT,
		grupo: G_KT,
	},
];
