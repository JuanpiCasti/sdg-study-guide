/** Fórmulas de los complementos de la cursada (bloque económico y contable). Ids con prefijo cu-co-. */
import type { FormulaDef } from './types';

const EC = '/cursada/elementos-de-economia/';
const CB = '/cursada/contabilidad-basica/';
const ER = '/cursada/estados-contables-y-ratios/';
const CO = '/cursada/costos/';
const TA = '/cursada/tasas-equivalentes/';

const G_EC = 'Elementos de economía';
const G_CB = 'Contabilidad básica';
const G_ER = 'Estados contables y ratios';
const G_CO = 'Costos y costeo';
const G_TA = 'Tasas equivalentes';

export const formulas: FormulaDef[] = [
	// ---------- Elementos de economía ----------
	{
		id: 'cu-co-equilibrio',
		nombre: 'Equilibrio de mercado con oferta y demanda lineales',
		tex: '\\begin{gathered} Q_d = a - b\\,P \\qquad Q_s = c + e\\,P\\\\ P^{*} = \\dfrac{a - c}{b + e} \\end{gathered}',
		variables: [
			{ s: 'Q_d,\\ Q_s', d: 'cantidad demandada y cantidad ofrecida a cada precio' },
			{ s: 'b,\\ e', d: 'cuánto cambian la cantidad demandada y la ofrecida por cada peso de precio' },
			{ s: 'P^{*}', d: 'precio de equilibrio: el que iguala Qd y Qs' },
		],
		regla: 'La cantidad de equilibrio sale de reemplazar P* en cualquiera de las dos rectas.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-elasticidad-precio',
		nombre: 'Elasticidad precio de la demanda (convención de la cursada)',
		tex: '|E_p| = \\left|\\dfrac{\\%\\Delta Q}{\\%\\Delta P}\\right| = \\left|\\dfrac{\\Delta Q / Q_0}{\\Delta P / P_0}\\right|',
		variables: [
			{ s: '\\Delta Q / Q_0', d: 'variación porcentual de la cantidad demandada' },
			{ s: '\\Delta P / P_0', d: 'variación porcentual del precio' },
		],
		regla: '|E| > 1: elástica. |E| < 1: inelástica. |E| = 1: unitaria. El libro la escribe con signo: negativa.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-elasticidad-lineal',
		nombre: 'Elasticidad en un punto de una demanda lineal',
		tex: 'Q = a - b\\,P \\quad\\Rightarrow\\quad |E_p| = b\\,\\dfrac{P}{Q}',
		variables: [
			{ s: 'b', d: 'unidades que se dejan de comprar por cada peso que sube el precio (pendiente)' },
			{ s: 'P,\\ Q', d: 'precio y cantidad del punto' },
		],
		regla: 'La pendiente es constante, la elasticidad no: vale 1 en el punto medio de la recta, más arriba es mayor y más abajo, menor.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-ingreso-total',
		nombre: 'Ingreso total y elasticidad',
		tex: '\\begin{gathered} IT = P \\cdot Q\\\\ \\%\\Delta IT \\approx \\%\\Delta P\\,\\bigl(1 - |E_p|\\bigr) \\end{gathered}',
		variables: [
			{ s: 'IT', d: 'ingreso total de los vendedores (gasto total de los compradores)' },
			{ s: '\\%\\Delta P', d: 'variación porcentual del precio, para cambios chicos' },
		],
		regla: 'Elástica: si sube el precio, baja el IT. Inelástica: si sube el precio, sube el IT. Unitaria: el IT es máximo.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-elasticidad-ingreso',
		nombre: 'Elasticidad ingreso de la demanda',
		tex: 'E_I = \\dfrac{\\%\\Delta Q}{\\%\\Delta Y}',
		variables: [{ s: '\\%\\Delta Y', d: 'variación porcentual del ingreso (renta) de los consumidores' }],
		regla: 'E_I < 0: bien inferior. E_I > 0: bien normal; entre 0 y 1, de primera necesidad; mayor que 1, de lujo.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-elasticidad-cruzada',
		nombre: 'Elasticidad cruzada',
		tex: 'E_{xy} = \\dfrac{\\%\\Delta Q_x}{\\%\\Delta P_y}',
		variables: [
			{ s: 'Q_x', d: 'cantidad demandada del bien x' },
			{ s: 'P_y', d: 'precio del bien y' },
		],
		regla: 'E_xy > 0: sustitutos. E_xy < 0: complementarios. E_xy = 0: independientes.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-inflacion',
		nombre: 'Tasa de inflación',
		tex: '\\pi_t = \\dfrac{IPC_t}{IPC_{t-1}} - 1',
		variables: [{ s: 'IPC_t', d: 'índice de precios al consumidor al final del período t' }],
		regla: 'Las tasas de varios períodos se componen: (1 + π₁)(1 + π₂) − 1, no se suman.',
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-desempleo',
		nombre: 'Tasa de desempleo',
		tex: '\\begin{gathered} u = \\dfrac{\\text{Desocupados}}{\\text{PEA}}\\\\ \\text{PEA} = \\text{Ocupados} + \\text{Desocupados} \\end{gathered}',
		variables: [{ s: '\\text{PEA}', d: 'población económicamente activa: quienes trabajan o buscan trabajo' }],
		tema: EC,
		grupo: G_EC,
	},
	{
		id: 'cu-co-cuantitativa',
		nombre: 'Ecuación cuantitativa del dinero',
		tex: 'M \\cdot V = P \\cdot Y',
		variables: [
			{ s: 'M', d: 'cantidad de dinero' },
			{ s: 'V', d: 'velocidad de circulación: veces que cada peso cambia de mano en el período' },
			{ s: 'P \\cdot Y', d: 'nivel de precios por producción real: el PBI nominal' },
		],
		regla: 'Con V y Y estables, si la cantidad de dinero crece más que la producción, suben los precios.',
		tema: EC,
		grupo: G_EC,
	},

	// ---------- Contabilidad básica ----------
	{
		id: 'cu-co-cmv',
		nombre: 'Costo de la mercadería vendida (diferencia de inventarios)',
		tex: '\\begin{aligned} EF &= EI + \\text{Compras} - CMV\\\\ CMV &= EI + \\text{Compras} - EF \\end{aligned}',
		variables: [
			{ s: 'EI,\\ EF', d: 'existencia (inventario) inicial y final, a costo' },
			{ s: '\\text{Compras}', d: 'compras del período, a costo' },
		],
		regla: 'Despejando: Compras = EF − EI + CMV. Así se estiman las compras para la rotación de proveedores.',
		tema: CB,
		grupo: G_CB,
	},
	{
		id: 'cu-co-costo-adquisicion',
		nombre: 'Costo de adquisición de un bien de uso',
		tex: 'VO = \\text{Precio de contado} + \\text{Gastos}',
		variables: [
			{ s: 'VO', d: 'valor de origen: lo que se activa y luego se amortiza' },
			{ s: '\\text{Gastos}', d: 'todo lo necesario para dejar el bien en condiciones de uso: fletes, montaje, instalación, honorarios técnicos, pruebas' },
		],
		regla: 'Los intereses por comprar a plazo no forman parte del costo: se devengan como gasto financiero.',
		tema: CB,
		grupo: G_CB,
	},
	{
		id: 'cu-co-valor-libro',
		nombre: 'Valor residual contable y resultado por venta',
		tex: '\\begin{aligned} VRC &= VO - AA\\\\ \\text{Resultado} &= \\text{Precio} - VRC \\end{aligned}',
		variables: [
			{ s: 'VRC', d: 'valor residual contable o valor libro: lo que falta amortizar' },
			{ s: 'AA', d: 'amortizaciones acumuladas hasta la fecha' },
			{ s: '\\text{Precio}', d: 'precio de venta del bien' },
			{ s: '\\text{Resultado}', d: 'ganancia (si es positivo) o pérdida por la venta' },
		],
		regla: 'Si el bien se da de baja sin venderlo, la pérdida es todo el VRC.',
		tema: CB,
		grupo: G_CB,
	},
	{
		id: 'cu-co-amort-lineal',
		nombre: 'Amortización lineal con valor residual',
		tex: 'CA = \\dfrac{VO - VR}{VU}',
		variables: [
			{ s: 'CA', d: 'cuota de amortización anual, igual todos los años' },
			{ s: 'VR', d: 'valor residual final estimado' },
			{ s: 'VU', d: 'vida útil en años' },
		],
		regla: 'El libro y los flujos del sitio usan VO / VU (valor residual cero).',
		tema: CB,
		grupo: G_CB,
	},
	{
		id: 'cu-co-amort-digitos',
		nombre: 'Amortización por suma de dígitos',
		tex: '\\begin{aligned} S &= \\dfrac{VU\\,(VU + 1)}{2}\\\\ CA_k^{\\text{crec}} &= (VO - VR)\\,\\dfrac{k}{S}\\\\ CA_k^{\\text{decr}} &= (VO - VR)\\,\\dfrac{VU - k + 1}{S} \\end{aligned}',
		variables: [
			{ s: 'S', d: 'suma de los dígitos de los años de vida útil (15 si son 5 años)' },
			{ s: 'k', d: 'año de vida del bien (1, 2, …, VU)' },
		],
		regla: 'Creciente: poco desgaste al principio. Decreciente: más amortización en los primeros años.',
		tema: CB,
		grupo: G_CB,
	},
	{
		id: 'cu-co-amort-saldo',
		nombre: 'Amortización por porcentaje fijo sobre el saldo',
		tex: '\\begin{aligned} CA_k &= (VO - AA_{k-1})\\cdot t\\\\ t_{\\text{exacta}} &= 1 - \\left(\\dfrac{VR}{VO}\\right)^{1/VU} \\end{aligned}',
		variables: [
			{ s: 'AA_{k-1}', d: 'amortizaciones acumuladas hasta el año anterior' },
			{ s: 't', d: 'porcentaje fijo que se aplica cada año al valor residual contable' },
		],
		regla: 'Con un t cualquiera el valor libro no llega al residual al final de la vida útil; con t exacta, sí.',
		tema: CB,
		grupo: G_CB,
	},
	{
		id: 'cu-co-amort-unidades',
		nombre: 'Amortización por unidades producidas',
		tex: 'CA_k = \\dfrac{VO - VR}{\\text{Capacidad total}} \\cdot u_k',
		variables: [
			{ s: 'u_k', d: 'unidades (horas, kilómetros) del año k; la suma no puede pasar de la capacidad total' },
		],
		tema: CB,
		grupo: G_CB,
	},

	// ---------- Estados contables y ratios ----------
	{
		id: 'cu-co-cmv-industrial',
		nombre: 'Costo de lo vendido en una empresa industrial',
		tex: '\\begin{aligned} MP_c &= EI_{MP} + C_{MP} - EF_{MP}\\\\ CP &= MP_c + MOD + CIF\\\\ PT &= EI_{PP} + CP - EF_{PP}\\\\ CMV &= EI_{PT} + PT - EF_{PT} \\end{aligned}',
		variables: [
			{ s: 'MP_c,\\ C_{MP}', d: 'materia prima consumida y compras de materia prima del período' },
			{ s: 'MP,\\ PP,\\ PT', d: 'inventarios de materias primas, producción en proceso y productos terminados' },
			{ s: 'CP', d: 'costo de producción del período' },
			{ s: 'MOD,\\ CIF', d: 'mano de obra directa y costos indirectos de fabricación' },
		],
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-liquidez',
		nombre: 'Ratios de liquidez',
		tex: '\\begin{aligned} \\text{Liquidez corriente} &= \\dfrac{AC}{PC}\\\\ \\text{Prueba ácida} &= \\dfrac{AC - Inv}{PC} \\end{aligned}',
		variables: [
			{ s: 'AC,\\ PC', d: 'activo corriente y pasivo corriente' },
			{ s: 'Inv', d: 'inventarios (bienes de cambio)' },
		],
		regla: 'La prueba ácida deja afuera los inventarios porque son lo más lento de convertir en dinero.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-endeudamiento',
		nombre: 'Ratios de endeudamiento (definiciones de la cursada)',
		tex: '\\begin{aligned} \\text{Endeudamiento} &= \\dfrac{\\text{Deuda}}{PN}\\\\ \\text{Multiplicador} &= \\dfrac{\\text{Activo}}{PN}\\\\ \\text{Solvencia} &= \\dfrac{PN}{\\text{Deuda}} \\end{aligned}',
		variables: [{ s: '\\text{Deuda}', d: 'pasivo total: todas las deudas con terceros' }],
		regla: 'Multiplicador = 1 + Endeudamiento. Otros textos llaman endeudamiento a Deuda / Activo.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-rentabilidad',
		nombre: 'Ratios de rentabilidad (definiciones de la cursada)',
		tex: '\\begin{aligned} ROA &= \\dfrac{RO}{\\text{Activo}}\\\\ ROE &= \\dfrac{RN}{PN}\\\\ ROS &= \\dfrac{RO}{\\text{Ventas}} \\end{aligned}',
		variables: [
			{ s: 'RO', d: 'resultado operativo (UAII, EBIT)' },
			{ s: 'RN', d: 'resultado neto, después de intereses e impuestos' },
		],
		regla: 'Son contables y de un período. El libro llama ROA y ROE a cocientes con flujos de caja.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-dupont',
		nombre: 'Descomposición de DuPont',
		tex: 'ROE = \\dfrac{RN}{\\text{Ventas}} \\cdot \\dfrac{\\text{Ventas}}{\\text{Activo}} \\cdot \\dfrac{\\text{Activo}}{PN}',
		variables: [
			{ s: '\\tfrac{RN}{\\text{Ventas}}', d: 'margen neto' },
			{ s: '\\tfrac{\\text{Ventas}}{\\text{Activo}}', d: 'rotación del activo' },
			{ s: '\\tfrac{\\text{Activo}}{PN}', d: 'multiplicador del patrimonio' },
		],
		regla: 'Margen por rotación da RN / Activo, que no es el ROA operativo de la cursada.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-rotaciones',
		nombre: 'Rotaciones y días',
		tex: '\\begin{aligned} \\text{Rot}_{\\text{inv}} &= \\dfrac{CMV}{\\text{Inventario}}\\\\ \\text{Rot}_{\\text{cxc}} &= \\dfrac{\\text{Ventas}}{\\text{Créditos}}\\\\ \\text{Rot}_{\\text{cxp}} &= \\dfrac{\\text{Compras}}{\\text{Proveedores}}\\\\ \\text{Días} &= \\dfrac{365}{\\text{Rot}} \\end{aligned}',
		variables: [
			{ s: '\\text{Inventario, Créditos, Proveedores}', d: 'saldos del balance; si hay dos balances, el promedio' },
			{ s: '\\text{Rot}_{\\text{activo}}', d: 'Ventas / Activo: cuántas veces se usa el activo para vender' },
		],
		regla: 'Si los créditos y las deudas incluyen IVA, las ventas y las compras también deberían incluirlo.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-cobertura',
		nombre: 'Ratios de cobertura',
		tex: '\\begin{aligned} \\text{De intereses} &= \\dfrac{UAII}{I}\\\\ \\text{Total} &= \\dfrac{UAII}{I + \\dfrac{A}{1 - t}} \\end{aligned}',
		variables: [
			{ s: 'I', d: 'intereses del período' },
			{ s: 'A', d: 'cuota de capital de las deudas del período' },
			{ s: 't', d: 'tasa del impuesto a las ganancias' },
		],
		regla: 'La cuota de capital se divide por (1 − t) porque se paga con utilidades después de impuestos.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-vertical-horizontal',
		nombre: 'Análisis vertical y horizontal',
		tex: '\\begin{aligned} \\text{Vertical} &= \\dfrac{\\text{Partida}}{\\text{Base}}\\\\ \\text{Horizontal} &= \\dfrac{X_t - X_{t-1}}{X_{t-1}} \\end{aligned}',
		variables: [
			{ s: '\\text{Base}', d: 'total del activo (balance) o ventas netas (estado de resultados) = 100%' },
			{ s: 'X_t', d: 'saldo de la partida en el período t' },
		],
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-ciclo',
		nombre: 'Ciclo operativo y ciclo de efectivo',
		tex: '\\begin{aligned} CO &= P_{\\text{inv}} + P_{\\text{cxc}}\\\\ CE &= CO - P_{\\text{cxp}} \\end{aligned}',
		variables: [
			{ s: 'CO,\\ CE', d: 'ciclo operativo y ciclo de efectivo, en días' },
			{ s: 'P_{\\text{inv}}', d: 'período de inventario: 365 / rotación del inventario' },
			{ s: 'P_{\\text{cxc}}', d: 'período de cobro: 365 / rotación de los créditos por ventas' },
			{ s: 'P_{\\text{cxp}}', d: 'período de pago: 365 / rotación de las cuentas por pagar' },
		],
		regla: 'El ciclo de efectivo son los días que hay que financiar entre que se paga a los proveedores y se cobra a los clientes.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-gao',
		nombre: 'Grado de apalancamiento operativo',
		tex: 'GAO = \\dfrac{\\%\\Delta UAII}{\\%\\Delta \\text{Ventas}} = \\dfrac{MC}{UAII}',
		variables: [
			{ s: 'MC', d: 'margen de contribución: ventas menos costos y gastos variables' },
			{ s: 'UAII', d: 'utilidad antes de intereses e impuestos (resultado operativo)' },
		],
		regla: 'Mide el efecto de los costos fijos operativos. Es la misma idea del apalancamiento operacional del libro.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-gaf',
		nombre: 'Grado de apalancamiento financiero',
		tex: 'GAF = \\dfrac{\\%\\Delta UPA}{\\%\\Delta UAII} = \\dfrac{UAII}{UAI}',
		variables: [
			{ s: 'UPA', d: 'utilidad por acción (o utilidad neta, si la cantidad de acciones no cambia)' },
			{ s: 'UAI', d: 'utilidad antes de impuestos: UAII menos intereses' },
		],
		regla: 'Mide el efecto de los intereses, que son un costo fijo financiero. Sin deuda, GAF = 1.',
		tema: ER,
		grupo: G_ER,
	},
	{
		id: 'cu-co-gat',
		nombre: 'Grado de apalancamiento total',
		tex: '\\begin{aligned} GAT &= GAO \\cdot GAF = \\dfrac{MC}{UAI}\\\\ &= \\dfrac{\\%\\Delta UPA}{\\%\\Delta \\text{Ventas}} \\end{aligned}',
		variables: [{ s: 'GAT', d: 'cuántas veces se amplifica en la utilidad neta un cambio porcentual de las ventas' }],
		tema: ER,
		grupo: G_ER,
	},

	// ---------- Costos y costeo ----------
	{
		id: 'cu-co-componentes-costo',
		nombre: 'Componentes del costo',
		tex: '\\begin{gathered} \\text{Primo} = MP + MOD\\\\ \\text{Conversión} = MOD + CIF\\\\ CP = MP + MOD + CIF\\\\ \\text{Total} = CP + \\text{Gastos} \\end{gathered}',
		variables: [
			{ s: '\\text{Primo, Conversión}', d: 'costo primo y costo de conversión' },
			{ s: 'CP,\\ \\text{Total}', d: 'costo de producción (o de fabricación) y costo total' },
			{ s: 'MP', d: 'materia prima (materiales directos)' },
			{ s: 'MOD', d: 'mano de obra directa' },
			{ s: 'CIF', d: 'costos indirectos de fabricación: materiales y mano de obra indirectos, energía, depreciación de planta' },
			{ s: '\\text{Gastos}', d: 'gastos del período: comercialización, administración y financieros' },
		],
		tema: CO,
		grupo: G_CO,
	},
	{
		id: 'cu-co-contribucion',
		nombre: 'Contribución marginal',
		tex: '\\begin{aligned} CM_u &= p - cv\\\\ CM &= (p - cv)\\,Q\\\\ RC &= \\dfrac{CM}{\\text{Ventas}} = 1 - \\dfrac{cv}{p} \\end{aligned}',
		variables: [
			{ s: 'CM_u,\\ CM', d: 'contribución marginal unitaria y total' },
			{ s: 'RC', d: 'razón de contribución: qué parte de cada peso vendido queda después de los costos variables' },
			{ s: 'p', d: 'precio de venta unitario' },
			{ s: 'cv', d: 'costo variable unitario: de producción y de comercialización' },
			{ s: 'Q', d: 'unidades vendidas' },
		],
		regla: 'Es lo que cada unidad deja para cubrir los costos fijos y, después, para la utilidad.',
		tema: CO,
		grupo: G_CO,
	},
	{
		id: 'cu-co-equilibrio-cm',
		nombre: 'Punto de equilibrio con la contribución marginal',
		tex: '\\begin{gathered} Q^{*} = \\dfrac{CF}{p - cv}\\\\ V^{*} = \\dfrac{CF}{1 - cv/p} \\end{gathered}',
		variables: [
			{ s: 'CF', d: 'costos fijos totales del período (de producción, administración y comercialización)' },
			{ s: 'V^{*}', d: 'ventas de equilibrio en pesos' },
		],
		tema: CO,
		grupo: G_CO,
	},
	{
		id: 'cu-co-diferencia-costeo',
		nombre: 'Diferencia de resultado entre costeo por absorción y variable',
		tex: '\\begin{aligned} R_{\\text{abs}} - R_{\\text{var}} &= CF_{EF} - CF_{EI}\\\\ &= (Q_p - Q_v)\\,\\dfrac{CF_p}{Q_p} \\end{aligned}',
		variables: [
			{ s: 'CF_{EF},\\ CF_{EI}', d: 'costos fijos de producción que quedan en el inventario final y que venían en el inicial' },
			{ s: 'Q_p,\\ Q_v', d: 'unidades producidas y vendidas en el período' },
			{ s: 'CF_p / Q_p', d: 'costo fijo de producción por unidad (la segunda igualdad vale si es el mismo en todos los períodos)' },
		],
		regla: 'Si se produce más de lo que se vende, absorción muestra más utilidad; si se vende más, variable. Sin cambio de inventario, igual.',
		tema: CO,
		grupo: G_CO,
	},

	// ---------- Tasas: complementos ----------
	{
		id: 'cu-co-interes-simple',
		nombre: 'Interés simple',
		tex: '\\begin{gathered} C_n = C_0\\,(1 + i\\,n)\\\\ I = C_0\\,i\\,n \\end{gathered}',
		variables: [
			{ s: 'C_0', d: 'capital inicial' },
			{ s: 'i', d: 'tasa del período, en la misma unidad de tiempo que n' },
			{ s: 'n', d: 'cantidad de períodos (puede ser fraccionaria: 42 meses son 3,5 años)' },
		],
		regla: 'El interés no se capitaliza: el monto crece en progresión aritmética. En compuesto, C_n = C_0 (1 + i)^n.',
		tema: TA,
		grupo: G_TA,
	},
	{
		id: 'cu-co-anio-comercial',
		nombre: 'Interés de un plazo en días: año civil y año comercial',
		tex: '\\begin{aligned} I_{\\text{civil}} &= C_0 \\cdot TNA \\cdot \\dfrac{d}{365}\\\\ I_{\\text{comercial}} &= C_0 \\cdot TNA \\cdot \\dfrac{d}{360} \\end{aligned}',
		variables: [{ s: 'd', d: 'días del plazo' }],
		regla: 'Con año comercial, 30 días son exactamente un mes y 60 días, un bimestre (m = 6).',
		tema: TA,
		grupo: G_TA,
	},
	{
		id: 'cu-co-anualidad-adelantada',
		nombre: 'Valor actual de una anualidad adelantada',
		tex: 'VA_{\\text{adel}} = C\\,\\dfrac{1 - (1 + i)^{-n}}{i}\\,(1 + i)',
		variables: [
			{ s: 'C', d: 'cuota, pagada al inicio de cada período' },
			{ s: 'n', d: 'cantidad de cuotas' },
		],
		regla: 'Es la vencida capitalizada un período. Excel: =VA(tasa; nper; −C; ; 1).',
		tema: TA,
		grupo: G_TA,
	},
	{
		id: 'cu-co-perpetuidad',
		nombre: 'Valor actual de una renta perpetua',
		tex: 'VA_{\\infty} = \\dfrac{C}{i}',
		variables: [{ s: 'C', d: 'cuota vencida, igual todos los períodos y sin fin' }],
		regla: 'Es el límite de la anualidad vencida cuando n tiende a infinito. Si la primera cuota es hoy, se suma C.',
		tema: TA,
		grupo: G_TA,
	},
];
