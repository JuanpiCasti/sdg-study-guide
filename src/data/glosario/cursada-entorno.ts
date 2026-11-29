/** Términos de los complementos de la cursada (bloque entorno). */
import type { Termino } from './types';

const EI = '/cursada/empresa-e-inversion/';
const EM = '/cursada/entorno-y-mercado/';
const MN = '/cursada/modelos-de-negocio/';

export const glosario: Termino[] = [
	// Empresa e inversión
	{ termino: 'Inversión económica', def: 'Inmovilización de recursos en bienes que permiten producir más bienes, bienes nuevos o servicios. Es la que estudia la evaluación de proyectos.', href: EI },
	{ termino: 'Inversión financiera', def: 'Adquisición de activos financieros (acciones, bonos, depósitos). Lo que para el inversor es inversión financiera, para la empresa es financiamiento.', href: EI },
	{ termino: 'Tipos de inversión', def: 'Clasificación de la cátedra: renovación (reemplazo de equipos), expansión (más capacidad o productos complementarios), modernización o innovación (bajar costos, mejorar o lanzar productos) y estratégica (integración vertical).', href: EI, cursada: 'Renovación, expansión, modernización, estratégica' },
	{ termino: 'Proyectos mutuamente excluyentes', def: 'Proyectos en los que hacer uno vuelve innecesario al otro. Se elige uno solo, el de mayor VAN.', href: EI },
	{ termino: 'Proyectos dependientes', def: 'Proyectos que solo se hacen si se hace otro. Se evalúan en conjunto con aquel del que dependen.', href: EI },
	{ termino: 'Proyectos independientes', def: 'Proyectos que pueden hacerse sin afectar a otros ni depender de ellos. Cada uno se evalúa por su cuenta.', href: EI },
	{ termino: 'Decisiones financieras', def: 'Las tres decisiones que optimiza la empresa: de inversión (qué activos comprar), de financiamiento (con qué fondos) y de dividendos (cuánto de la utilidad repartir).', href: EI },
	{ termino: 'Enfoque sistémico', def: 'Mirada de la empresa como un sistema abierto, rodeado por el microentorno (proveedores, clientes, competencia) y el macroentorno (gobierno, tasas, tipo de cambio), con relaciones de ida y vuelta.', href: EI },
	{ termino: 'Instancias de decisión', def: 'Corte de la empresa en tres niveles: estratégica (estructura de activos, financiamiento y costos; largo plazo), corriente (capital de trabajo; corto plazo) y programación anual (presupuesto del año).', href: EI },
	{ termino: 'Ciclo operativo', def: 'Días que van desde que ingresan los bienes hasta que se cobra la venta: días de stock más días de crédito a clientes. Restando los días de pago a proveedores se obtiene el ciclo de caja.', href: EI },
	{ termino: 'Estudios ex ante y ex post', def: 'Los ex ante se hacen antes de invertir, para anticipar el comportamiento del proyecto; los ex post, durante su vida útil, para comparar lo real con lo planeado.', href: EI },
	{ termino: 'Caso de negocio', def: 'Documento que justifica un proyecto dentro de una organización para obtener su aprobación: problema, alcance, recursos, cronograma, presupuesto preliminar y beneficios esperados.', href: EI },
	{ termino: 'Plan de negocio', def: 'Documento que detalla en forma ordenada los aspectos operativos y financieros de un negocio: resumen ejecutivo, mercado, comercialización, organización, operaciones, proyecciones y riesgos.', href: EI },

	// Entorno y mercado
	{ termino: 'Análisis PEST', def: 'Análisis de los factores políticos, económicos, socioculturales y tecnológicos del entorno, con su situación actual, su evolución esperada y su impacto en el proyecto.', href: EM },
	{ termino: 'Cinco fuerzas de Porter', def: 'Las fuerzas que determinan la rentabilidad de un sector: amenaza de nuevos entrantes, poder de proveedores, poder de compradores, amenaza de sustitutos y rivalidad entre competidores.', href: EM },
	{ termino: 'Estrategias genéricas', def: 'Las tres formas de ganar ventaja competitiva según Porter: liderazgo en costos, diferenciación y enfoque en un segmento.', href: EM },
	{ termino: 'FODA', def: 'Matriz de fortalezas y debilidades (internas) y oportunidades y amenazas (externas) de un proyecto o de un competidor.', href: EM, cursada: 'FODA' },
	{ termino: 'Matriz de Ansoff', def: 'Matriz de crecimiento que cruza productos y mercados actuales o nuevos: penetración, desarrollo de mercado, desarrollo de producto y diversificación.', href: EM },
	{ termino: 'Mercado potencial', def: 'Todos los que podrían llegar a usar el producto. Los filtros demográfico, psicográfico, de adopción y de participación lo reducen al atendible, al factible, al objetivo y a las unidades presupuestadas.', href: EM },
	{ termino: 'TAM, SAM y SOM', def: 'Mercado total (todo el universo), mercado que el modelo de negocio puede servir y mercado que los recursos permiten conseguir.', href: EM },
	{ termino: 'Posicionamiento', def: 'Lugar que ocupa un producto en la mente del consumidor en relación con los de la competencia. Importa cómo lo percibe el consumidor, no cómo es.', href: EM },
	{ termino: 'Mapa perceptual', def: 'Gráfico que ubica las marcas según cómo perciben los consumidores dos atributos. Muestra contra quién se compite y qué espacios quedan libres.', href: EM },
	{ termino: 'Precio mínimo', def: 'El costo variable unitario: por debajo de ese precio cada venta agrega pérdida.', href: EM },
	{ termino: 'Precio técnico', def: 'El costo total unitario: cubre los costos fijos y variables con beneficio nulo.', href: EM },
	{ termino: 'Precio objetivo', def: 'El precio que da una rentabilidad buscada sobre el capital invertido: costo total unitario más la ganancia buscada por unidad.', href: EM },
	{ termino: 'Longitud del canal', def: 'Cantidad de intermediarios entre el fabricante y el consumidor final: directo, corto o largo.', href: EM },
	{ termino: 'Anchura del canal', def: 'Cantidad de intermediarios o puntos de venta en un mismo nivel del canal: distribución intensiva, selectiva o exclusiva.', href: EM },
	{ termino: 'Estrategias push y pull', def: 'Push (empuje): el esfuerzo comercial se dirige a los intermediarios para que empujen el producto. Pull (tracción): se genera la demanda en el consumidor para que lo pida.', href: EM },
	{ termino: 'Mezcla promocional', def: 'Combinación de publicidad, promoción de ventas, relaciones públicas, venta personal y marketing directo con que se comunica el producto.', href: EM },

	// Modelos de negocio
	{ termino: 'Business Model Canvas', def: 'Lienzo de nueve bloques para describir cómo una organización crea, entrega y captura valor: segmentos, propuesta de valor, canales, relaciones, ingresos, recursos, actividades, socios y costos.', href: MN, cursada: 'BMC' },
	{ termino: 'Value Proposition Canvas', def: 'Lienzo que contrasta el perfil del cliente (trabajos, dolores, beneficios) con el mapa de valor de la oferta (productos, aliviadores, creadores de beneficios).', href: MN, cursada: 'VPC' },
	{ termino: 'Lean Canvas', def: 'Variante del Business Model Canvas pensada para emprendimientos nuevos: parte del problema y agrega solución, métricas clave y ventaja injusta.', href: MN },
	{ termino: 'Producto mínimo viable', def: 'La versión más simple de un producto que permite aprender de clientes reales con el menor esfuerzo.', href: MN, cursada: 'MVP' },
	{ termino: 'Elementos económicos del modelo de negocio', def: 'Según Mullins: modelo de ingresos, margen bruto, gastos de explotación, capital circulante e inversiones.', href: MN },
];
