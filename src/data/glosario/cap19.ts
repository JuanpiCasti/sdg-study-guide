/** Términos del glosario del capítulo 19. */
import type { Termino } from './types';

const C19 = '/evaluacion-social/preparacion-y-evaluacion-social/';
const FS = `${C19}del-flujo-privado-al-social/`;
const AP = `${C19}aplicacion/`;

export const glosario: Termino[] = [
	{ termino: 'Beneficio social', def: 'Valor que tiene para la sociedad la mayor disponibilidad de un bien gracias al proyecto, más el ahorro de factores que se logra cuando otros productores reducen su producción sin perjudicar al consumidor.', href: C19 },
	{ termino: 'Beneficio bruto social directo', def: 'Suma del ahorro de recursos (lo que se dejaba de gastar en sustitutos) y del beneficio por mayor consumo (el área bajo la curva de demanda entre el consumo sin y con proyecto).', href: AP },
	{ termino: 'Bien transable', def: 'Bien que puede comerciarse internacionalmente. Para llevarlo a precio social se le descuentan el IVA y los aranceles y se lo ajusta por el precio social de la divisa.', href: FS },
	{ termino: 'Bono de carbono', def: 'Derecho a emitir una tonelada de dióxido de carbono que se transa en mercados internacionales: es un ingreso para quien reduce emisiones y un costo para quien emite de más.', href: C19 },
	{ termino: 'Costo social', def: 'Valor que tiene para la sociedad proveer más factores de producción a los mercados donde se abastece el proyecto, incluido el efecto de que otros usuarios dejen de usarlos.', href: C19 },
	{ termino: 'Efectos indirectos', def: 'Cambios en la producción y el consumo de bienes relacionados con los del proyecto, que aparecen cuando el proyecto modifica sus precios de mercado. Algunos autores incluyen en ellos a las externalidades.', href: C19 },
	{ termino: 'Efectos intangibles', def: 'Efectos que pueden identificarse pero no cuantificarse, como el aporte a la soberanía, la imagen del gobierno o el orgullo nacional. Se consideran en forma cualitativa.', href: C19 },
	{ termino: 'Evaluación mixta', def: 'Evaluación de un proyecto público que puede administrar un privado: el privado analiza su propia rentabilidad y el Estado proyecta la inversión social que debe hacer para cumplir sus objetivos.', href: C19 },
	{ termino: 'Factor de ajuste', def: 'Coeficiente que convierte un precio de mercado en precio social. Lo publica la entidad de planificación para la mano de obra, según su calificación, y para la divisa.', href: FS },
	{ termino: 'Precio social de la divisa', def: 'Valor que tiene para el país la moneda extranjera. Difiere del tipo de cambio de mercado cuando hay distorsiones o escasez de divisas, y se aplica a lo que el proyecto importa o exporta.', href: C19 },
	{ termino: 'Precio social de la mano de obra', def: 'Costo para la sociedad de emplear trabajadores en el proyecto. Coincide con el salario de mercado solo con pleno empleo; puede diferir según la calificación, la edad o la región.', href: C19 },
	{ termino: 'Responsabilidad social empresarial (RSE)', def: 'Visión de los negocios que integra el desempeño económico con el respeto por los valores éticos, las personas, la comunidad y el medio ambiente. No es filantropía: apunta a ser sustentable en el tiempo.', href: C19 },
	{ termino: 'Tasa social de descuento', def: 'Costo de oportunidad en que incurre el país al usar recursos para financiar proyectos. Normalmente la calcula y publica la entidad estatal de planificación.', href: C19 },
	{ termino: 'Triple resultado', def: 'Criterio (triple bottom line) que evalúa un proyecto en tres dimensiones: rentabilidad económica, social y ambiental.', href: C19 },
	{ termino: 'VAN social', def: 'VAN de un flujo construido a precios sociales, sin impuestos ni subsidios y con las externalidades cuantificables, descontado a la tasa social. La TIR social es la tasa que lo anula.', href: FS },
];
