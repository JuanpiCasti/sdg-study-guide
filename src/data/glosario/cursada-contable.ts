/** Términos de los complementos de la cursada (bloque económico y contable). */
import type { Termino } from './types';

const EC = '/cursada/elementos-de-economia/';
const CB = '/cursada/contabilidad-basica/';
const ER = '/cursada/estados-contables-y-ratios/';
const CO = '/cursada/costos/';

export const glosario: Termino[] = [
	// Economía
	{ termino: 'Demanda', def: 'Cantidades de un bien que los consumidores están dispuestos a comprar a cada precio, con lo demás constante. Si cambia el precio, se recorre la curva; si cambia otro factor (ingreso, precios de otros bienes, gustos), la curva se desplaza.', href: EC },
	{ termino: 'Oferta', def: 'Cantidades de un bien que los productores están dispuestos a vender a cada precio. Se desplaza con los costos de producción, la cantidad de empresas, la tecnología o las expectativas.', href: EC },
	{ termino: 'Equilibrio de mercado', def: 'Precio al que la cantidad demandada es igual a la ofrecida. Por encima sobra producto; por debajo falta.', href: EC },
	{ termino: 'Elasticidad ingreso', def: 'Variación porcentual de la cantidad demandada ante una variación porcentual del ingreso de los consumidores. Negativa en los bienes inferiores, positiva en los normales y mayor que 1 en los de lujo.', href: EC },
	{ termino: 'Elasticidad cruzada', def: 'Variación porcentual de la cantidad demandada de un bien ante una variación porcentual del precio de otro. Positiva entre sustitutos, negativa entre complementarios.', href: EC },
	{ termino: 'Bien inferior', def: 'Bien cuya demanda baja cuando sube el ingreso de los consumidores (elasticidad ingreso negativa).', href: EC },
	{ termino: 'Bien de lujo', def: 'Bien normal cuya demanda crece proporcionalmente más que el ingreso (elasticidad ingreso mayor que 1).', href: EC },
	{ termino: 'Bienes sustitutos y complementarios', def: 'Sustitutos: se usan uno en lugar del otro; si sube el precio de uno, aumenta la demanda del otro. Complementarios: se usan juntos; si sube el precio de uno, baja la demanda del otro.', href: EC },
	{ termino: 'Precio máximo', def: 'Tope legal al precio. Si está por debajo del equilibrio, la cantidad demandada supera a la ofrecida: hay escasez, colas y mercado negro.', href: EC },
	{ termino: 'Precio mínimo', def: 'Piso legal al precio. Si está por encima del equilibrio, la cantidad ofrecida supera a la demandada: hay excedente. El salario mínimo es el caso típico.', href: EC },
	{ termino: 'Competencia perfecta', def: 'Mercado con muchos vendedores de un producto homogéneo, sin barreras de entrada: ninguno puede influir en el precio.', href: EC },
	{ termino: 'Monopolio', def: 'Mercado con un único vendedor de un producto sin sustitutos cercanos y con barreras de entrada: fija el precio o la cantidad.', href: EC },
	{ termino: 'Oligopolio', def: 'Mercado con pocos vendedores, cada uno pendiente de lo que hacen los demás, con barreras de entrada importantes.', href: EC },
	{ termino: 'Competencia monopolística', def: 'Mercado con muchos vendedores de productos diferenciados (marca, calidad, ubicación): cada uno tiene cierto margen para fijar su precio.', href: EC },
	{ termino: 'Desempleo', def: 'Situación de quienes buscan trabajo y no lo consiguen. La tasa de desempleo es desocupados sobre población económicamente activa.', href: EC },
	{ termino: 'Flujo y stock', def: 'Un stock es una magnitud medida en un momento (el balance, la cantidad de dinero, la deuda). Un flujo se mide por período (el PBI, el estado de resultados, el flujo de caja).', href: EC },
	// Contabilidad básica
	{ termino: 'Partida doble', def: 'Principio de registración: cada operación afecta al menos dos cuentas por el mismo importe, de modo que siempre se cumple Activo = Pasivo + Patrimonio neto.', href: CB },
	{ termino: 'Variación permutativa', def: 'Operación que cambia la composición del activo o del pasivo sin alterar el patrimonio neto: comprar mercadería a crédito, pagar una deuda, cobrar a un cliente.', href: CB },
	{ termino: 'Variación modificativa', def: 'Operación que aumenta o disminuye el patrimonio neto: un resultado positivo (venta con ganancia, comisión cobrada) o negativo (alquiler, sueldos, reparaciones).', href: CB },
	{ termino: 'Costo de la mercadería vendida (CMV)', def: 'Costo de lo que se vendió en el período. Con inventario periódico: existencia inicial más compras menos existencia final.', href: CB, cursada: 'CMV' },
	{ termino: 'Bien de uso', def: 'Bien tangible destinado a la actividad principal, con vida útil de más de un año y que no está a la venta: edificios, máquinas, rodados, equipos.', href: CB },
	{ termino: 'Mejora y reparación', def: 'Una mejora aumenta la capacidad o la vida útil del bien y se suma a su costo (se activa). Una reparación solo recupera la capacidad perdida y es un resultado negativo del período.', href: CB },
	{ termino: 'Valor residual', def: 'Valor que se estima que tendrá el bien al final de su vida útil. La cursada lo resta del valor de origen antes de amortizar; el libro amortiza sin valor residual.', href: CB, cursada: 'VR' },
	{ termino: 'Amortización acumulada', def: 'Suma de las amortizaciones de un bien desde su alta. Restada del valor de origen da el valor residual contable (valor libro).', href: CB },
	{ termino: 'Suma de dígitos', def: 'Método de amortización que reparte el valor amortizable en proporción a los años de vida: k / S en el creciente y (VU − k + 1) / S en el decreciente, con S = 1 + 2 + … + VU.', href: CB },
	// Estados contables
	{ termino: 'Estado de resultados', def: 'Estado contable que muestra los ingresos y los costos devengados en un período y el resultado (ganancia o pérdida) que dejan. Es un flujo, no una foto.', href: ER },
	{ termino: 'Costo del producto y costo del período', def: 'El costo del producto (materiales, mano de obra y gastos de fabricación) queda en el inventario hasta que se vende. El costo del período (comercialización, administración) va a resultados cuando se incurre.', href: ER },
	{ termino: 'Presupuesto económico', def: 'Proyección de los resultados de un período por lo devengado: ventas, costos y utilidad, sin importar cuándo se cobra o se paga.', href: ER },
	{ termino: 'Presupuesto financiero', def: 'Proyección de los cobros, los pagos y el saldo de caja de cada subperíodo. Muestra si hará falta financiamiento aunque el resultado sea positivo.', href: ER },
	{ termino: 'Liquidez corriente', def: 'Activo corriente dividido por pasivo corriente: cuántos pesos de activos de corto plazo hay por cada peso de deuda de corto plazo.', href: ER },
	{ termino: 'Prueba ácida', def: 'Activo corriente menos inventarios, dividido por pasivo corriente: la liquidez sin contar con vender el stock.', href: ER },
	{ termino: 'Endeudamiento', def: 'En la cursada, deuda total dividida por patrimonio neto. Otros textos lo calculan sobre el activo total.', href: ER },
	{ termino: 'Multiplicador del patrimonio', def: 'Activo total dividido por patrimonio neto. Es uno de los tres factores de la descomposición de DuPont.', href: ER },
	{ termino: 'Solvencia', def: 'Patrimonio neto dividido por la deuda total: la inversa del endeudamiento de la cursada.', href: ER },
	{ termino: 'ROS', def: 'Rentabilidad sobre ventas: resultado operativo dividido por ventas.', href: ER },
	{ termino: 'DuPont', def: 'Descomposición del ROE en margen neto, rotación del activo y multiplicador del patrimonio.', href: ER },
	{ termino: 'Análisis vertical', def: 'Cada partida de un estado como porcentaje de una base del mismo período: el activo total en el balance, las ventas en el estado de resultados.', href: ER },
	{ termino: 'Análisis horizontal', def: 'Variación absoluta y relativa de cada partida entre dos períodos.', href: ER },
	{ termino: 'Ciclo operativo', def: 'Días que pasan desde que se compra el inventario hasta que se cobra la venta: período de inventario más período de cobro.', href: ER },
	{ termino: 'Ciclo de efectivo', def: 'Ciclo operativo menos el período de pago a proveedores: los días que la empresa tiene que financiar con fondos propios o préstamos.', href: ER },
	{ termino: 'Grado de apalancamiento operativo (GAO)', def: 'Variación porcentual de la UAII ante una variación porcentual de las ventas; también, margen de contribución sobre UAII.', href: ER, cursada: 'GAO' },
	{ termino: 'Grado de apalancamiento financiero (GAF)', def: 'Variación porcentual de la utilidad por acción ante una variación porcentual de la UAII; también, UAII sobre UAI.', href: ER, cursada: 'GAF' },
	// Costos
	{ termino: 'Costo y gasto', def: 'Costo: lo que se consume para producir y se incorpora al producto, que lo lleva al inventario hasta la venta. Gasto: lo que se consume en el período para vender, administrar o financiarse, y va directo a resultados.', href: CO },
	{ termino: 'Costos directos e indirectos', def: 'Directos: se identifican con cada unidad o producto (materia prima, mano de obra directa). Indirectos: son comunes a varios productos y se asignan con una base de prorrateo.', href: CO },
	{ termino: 'Costos indirectos de fabricación (CIF)', def: 'Costos de la planta que no se identifican con una unidad: materiales y mano de obra indirectos, energía, mantenimiento, depreciación de las máquinas.', href: CO, cursada: 'CIF' },
	{ termino: 'Costo primo', def: 'Materia prima más mano de obra directa.', href: CO },
	{ termino: 'Costo de conversión', def: 'Mano de obra directa más costos indirectos de fabricación: lo que cuesta transformar la materia prima.', href: CO },
	{ termino: 'Costos semifijos', def: 'Costos que no son ni fijos ni variables puros: los escalonados se mantienen por tramos de volumen y saltan; los mixtos tienen una parte fija y otra variable.', href: CO, cursada: 'Semivariables' },
	{ termino: 'Costeo variable', def: 'Sistema que carga al producto solo los costos variables de producción; los costos fijos de producción van a resultados en el período. También se llama costeo directo.', href: CO, cursada: 'Costeo directo' },
	{ termino: 'Costeo por absorción', def: 'Sistema que carga al producto todos los costos de producción, fijos y variables: parte de los fijos queda en el inventario hasta que se vende. También se llama costeo integral o completo.', href: CO },
	{ termino: 'Contribución marginal', def: 'Precio menos costo variable unitario (o ventas menos costos variables): lo que queda para cubrir los costos fijos y dejar utilidad. El libro la llama margen de contribución.', href: CO },
];
