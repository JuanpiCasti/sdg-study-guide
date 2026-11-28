/** Glosario: término, definición breve, tema donde se desarrolla y equivalente en la cursada. */

export interface Termino {
	termino: string;
	def: string;
	href: string;
	/** Cómo se lo nombra en la cursada, si cambia */
	cursada?: string;
}

const C1 = '/fundamentos/estudio-de-proyectos/';
const MF = '/evaluacion/criterios/matematica-financiera/';
const VT = '/evaluacion/criterios/van-y-tir/';
const VV = '/evaluacion/criterios/van-vs-tir/';
const AJ = '/evaluacion/criterios/van-y-tir-ajustados/';
const OC = '/evaluacion/criterios/payback-roa-roe-rbc/';
const AE = '/evaluacion/criterios/anualidad-equivalente/';
const IN = '/evaluacion/criterios/inflacion/';

export const glosario: Termino[] = [
	{ termino: 'Activos monetarios', def: 'Los que pierden valor real con la inflación: efectivo, cuentas por cobrar o por pagar en moneda nacional. Los no monetarios (inventarios, equipos, deuda en moneda extranjera) lo conservan.', href: IN },
	{ termino: 'Anualidad', def: 'Serie de pagos o depósitos iguales y periódicos.', href: MF, cursada: 'Cuota' },
	{ termino: 'Anualidad equivalente', def: 'Cuota constante que, a una tasa dada, tiene el mismo valor actual que un flujo desigual. Según lo que se anualice: CAE (costo), BAE (beneficio) o TAE (tasa).', href: AE },
	{ termino: 'Capacidad de pago del proyecto', def: 'Finalidad de un estudio que busca saber si el proyecto puede cumplir con las deudas tomadas para realizarlo.', href: C1 },
	{ termino: 'Costo anual equivalente (CAE)', def: 'Valor actual de un flujo de costos dividido por el factor de anualidad. Sirve, por ejemplo, para decidir el momento óptimo de reemplazo de un activo.', href: AE },
	{ termino: 'Evaluación de proyectos', def: 'Conjunto de antecedentes justificatorios que establecen las ventajas y desventajas de asignar recursos a una idea o un objetivo.', href: C1 },
	{ termino: 'Evaluación incremental', def: 'Evaluación de inversiones en empresas en marcha que considera solo los costos y beneficios que cambian con la decisión. También se llama marginal.', href: C1, cursada: '“Todo es incremental”' },
	{ termino: 'Evaluación social', def: 'Comparación de los beneficios y costos de una inversión para la comunidad en su conjunto, con precios sombra y considerando efectos indirectos, intangibles y externalidades.', href: C1 },
	{ termino: 'Externalidades', def: 'Efectos positivos o negativos de un proyecto que van más allá de quien invierte, como la contaminación o la redistribución del ingreso.', href: C1 },
	{ termino: 'Factor de actualización', def: '1/(1+i)ᵗ: convierte un monto del período t en su equivalente de hoy. También se llama factor de descuento.', href: MF },
	{ termino: 'Flujo de caja', def: 'Registro de los ingresos y egresos de un proyecto en cada período del horizonte de evaluación. Según qué se quiera medir, es el del proyecto o el del inversionista.', href: C1, cursada: 'Flujo de fondos' },
	{ termino: 'Inflación', def: 'Alza sostenida del nivel general de precios. Afecta la rentabilidad cuando no todos los componentes del flujo se ajustan en la misma proporción.', href: IN },
	{ termino: 'Intersección de Fisher', def: 'Tasa de descuento a la que dos proyectos tienen el mismo VAN. Por debajo de ella, el VAN y la TIR pueden ordenarlos de manera distinta.', href: VV, cursada: 'Tasa de Fisher' },
	{ termino: 'Leasing', def: 'Forma de financiar un activo mediante pagos periódicos de arriendo, con opción de compra al pagar la última cuota.', href: C1 },
	{ termino: 'Outsourcing', def: 'Externalización de procesos que la empresa hacía internamente.', href: C1, cursada: 'Tercerización' },
	{ termino: 'Periodo de recuperación', def: 'Número de períodos necesarios para recuperar la inversión inicial. En su versión descontada, se acumulan los flujos actualizados.', href: OC, cursada: 'Payback / payback descontado' },
	{ termino: 'Planificación', def: 'Proceso mediador entre el futuro y el presente: decidir hoy anticipando lo que puede pasar mañana.', href: C1 },
	{ termino: 'Precios sombra', def: 'Precios de mercado corregidos por las distorsiones, que usa la evaluación social. También se llaman precios sociales.', href: C1 },
	{ termino: 'Preinversión', def: 'Las tres etapas previas a invertir: identificación de la oportunidad, preparación y evaluación del proyecto.', href: C1 },
	{ termino: 'Proyecto', def: 'Búsqueda de una solución inteligente al planteamiento de un problema que tiende a resolver una necesidad humana o un deseo.', href: C1 },
	{ termino: 'Razón beneficio-costo (RBC)', def: 'Cociente entre el valor actual de los beneficios y el de los costos (con la inversión incluida). Es mayor que uno si el VAN es positivo.', href: OC },
	{ termino: 'Rentabilidad del inversionista', def: 'Rentabilidad de los recursos propios que el inversionista aporta. Se mide con el flujo que incluye el financiamiento.', href: C1, cursada: 'Flujo del inversionista' },
	{ termino: 'Rentabilidad del proyecto', def: 'Rentabilidad del total de la inversión, sin importar de dónde vienen los fondos.', href: C1, cursada: 'Flujo del proyecto' },
	{ termino: 'ROA', def: 'Retorno sobre los activos: flujo operativo sin deuda de un período dividido por el valor de los activos.', href: OC },
	{ termino: 'ROE', def: 'Retorno sobre el patrimonio: flujo operativo con los gastos financieros dividido por el patrimonio (inversión menos préstamo).', href: OC },
	{ termino: 'Tasa de descuento', def: 'Rentabilidad que exige el inversionista, con la que se actualizan los flujos. Compensa el valor del dinero en el tiempo y el riesgo.', href: VT, cursada: 'Tasa de corte' },
	{ termino: 'Tasa interna de retorno (TIR)', def: 'Tasa que hace cero el VAN. El proyecto se acepta si es mayor o igual que la tasa de descuento.', href: VT },
	{ termino: 'Tasa real', def: 'Tasa corregida por la inflación: R = (r − φ)/(1 + φ), donde r es la tasa nominal.', href: IN },
	{ termino: 'TIR ajustada', def: 'TIR de los activos corregida por el valor presente del ahorro tributario de la deuda.', href: AJ },
	{ termino: 'TIR múltiples', def: 'Más de una tasa que anula el VAN. Puede ocurrir cuando el flujo cambia de signo más de una vez; en ese caso se decide con el VAN.', href: VT },
	{ termino: 'TNA y TEA', def: 'Tasa nominal anual y tasa efectiva anual. Con m capitalizaciones por año, TEA = (1 + TNA/m)ᵐ − 1.', href: MF, cursada: 'Uso habitual en los ejercicios' },
	{ termino: 'Valor actual', def: 'Equivalente hoy de un monto futuro: el monto dividido por (1+i)ⁿ. También se llama valor presente.', href: MF },
	{ termino: 'Valor actual neto (VAN)', def: 'Diferencia entre todos los ingresos y egresos de un proyecto expresados en moneda actual. Se acepta el proyecto si es mayor o igual que cero.', href: VT },
	{ termino: 'Valor anual equivalente (VAE)', def: 'VAN de un proyecto expresado como cuota constante durante su vida útil. Se usa para comparar proyectos de distinta duración.', href: AE },
	{ termino: 'Valor futuro', def: 'Monto que se acumula al capitalizar una suma de hoy: el monto por (1+i)ⁿ.', href: MF },
	{ termino: 'Valor tiempo del dinero', def: 'Rentabilidad que debe recibir el inversionista por postergar su consumo. Un peso hoy vale más que un peso mañana.', href: MF },
	{ termino: 'VAN ajustado', def: 'VAN del proyecto puro más el VAN del flujo de la deuda, cada uno descontado a su propia tasa.', href: AJ },
];
