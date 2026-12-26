// Opciones del formulario "Reel".
// La página arma la receta con estos valores y el skill de edición la lee,
// así que los `id` son parte del contrato: si cambia uno, cambia la receta.

export const VERSION_RECETA = 1;

// Mismo archivo para las dos plataformas: vertical 1080x1920.
// Los márgenes (px) son aproximados y conservadores: ni Instagram ni TikTok
// publican una medida oficial para videos orgánicos.
export const FORMATO = {
  ancho: 1080,
  alto: 1920,
  fps: 30,
  zonaSegura: { arriba: 295, abajo: 672, izquierda: 80, derecha: 192 },
};

export const PLATAFORMAS = [
  { id: 'reels', label: 'Instagram Reels' },
  { id: 'tiktok', label: 'TikTok' },
  { id: 'ambas', label: 'Las dos' },
];

// Define cómo se corta: con voz se cortan silencios, sin voz se eligen planos.
export const MATERIALES = [
  { id: 'camara', label: 'Persona hablando a cámara', tieneVoz: true },
  { id: 'entrevista', label: 'Entrevista o podcast', tieneVoz: true },
  { id: 'pantalla', label: 'Grabación de pantalla con voz', tieneVoz: true },
  { id: 'tomas', label: 'Tomas de producto o lugar, sin voz', tieneVoz: false },
];

// Duración máxima del video final, en segundos.
export const DURACIONES = [
  { id: 15, label: 'Hasta 15 segundos' },
  { id: 30, label: 'Hasta 30 segundos' },
  { id: 60, label: 'Hasta 1 minuto' },
  { id: 90, label: 'Hasta 1 minuto y medio' },
];

export const SUBTITULOS = [
  { id: 'palabra', label: 'Palabra por palabra, resaltada', requiereVoz: true },
  { id: 'frase', label: 'Frases cortas, estilo limpio', requiereVoz: true },
  { id: 'clave', label: 'Solo textos clave en pantalla', requiereVoz: false },
  { id: 'ninguno', label: 'Sin subtítulos', requiereVoz: false },
];

// margenSilencio: segundos que se dejan alrededor de cada frase (auto-editor --margin).
// planoMaximo: segundos que puede durar un plano sin corte ni zoom.
export const RITMOS = [
  { id: 'tranquilo', label: 'Tranquilo, con pausas', margenSilencio: 0.4, planoMaximo: 6 },
  { id: 'natural', label: 'Natural, sin tiempos muertos', margenSilencio: 0.2, planoMaximo: 4 },
  { id: 'rapido', label: 'Rápido, cortes seguidos', margenSilencio: 0.08, planoMaximo: 2.5 },
];

export const MUSICAS = [
  { id: 'app', label: 'La agrego después en Instagram o TikTok', requiereArchivo: false },
  { id: 'archivo', label: 'Uso un archivo propio o con licencia', requiereArchivo: true },
  { id: 'ninguna', label: 'Sin música', requiereArchivo: false },
];

export const GANCHOS = [
  { id: 'mejor_frase', label: 'Arrancar con la frase más fuerte del video', requiereVoz: true },
  { id: 'pregunta', label: 'Pregunta en pantalla', requiereVoz: false },
  { id: 'resultado', label: 'Mostrar primero el resultado final', requiereVoz: false },
  { id: 'titulo', label: 'Título directo en pantalla', requiereVoz: false },
];

// Marca: todo opcional. Sin datos, el video sale con texto blanco y sin logo.
export const MARCA_INICIAL = { nombre: '', color: '#FFFFFF', logo: '' };

export const OBJETIVOS = [
  {
    id: 'vender',
    label: 'Vender un producto o servicio',
    ejemploGancho: '¿Todavía hacés esto a mano?',
    sugerencia: { duracion: 30, subtitulos: 'palabra', ritmo: 'rapido', musica: 'app', gancho: 'resultado', cierre: 'Escribinos y te pasamos precio' },
  },
  {
    id: 'alcance',
    label: 'Llegar a gente nueva',
    ejemploGancho: 'Nadie te cuenta esto sobre...',
    sugerencia: { duracion: 15, subtitulos: 'palabra', ritmo: 'rapido', musica: 'app', gancho: 'mejor_frase', cierre: 'Seguinos para ver más' },
  },
  {
    id: 'educar',
    label: 'Enseñar algo o hacer un tutorial',
    ejemploGancho: '3 errores que cometés al...',
    sugerencia: { duracion: 60, subtitulos: 'frase', ritmo: 'natural', musica: 'ninguna', gancho: 'pregunta', cierre: 'Guardalo para cuando lo necesites' },
  },
  {
    id: 'confianza',
    label: 'Mostrar un testimonio o caso real',
    ejemploGancho: 'Así cambió el negocio de...',
    sugerencia: { duracion: 60, subtitulos: 'frase', ritmo: 'tranquilo', musica: 'ninguna', gancho: 'mejor_frase', cierre: 'Contanos tu caso' },
  },
  {
    id: 'promo',
    label: 'Anunciar una promo o un evento',
    ejemploGancho: 'Solo hasta el domingo',
    sugerencia: { duracion: 15, subtitulos: 'clave', ritmo: 'rapido', musica: 'app', gancho: 'titulo', cierre: 'Reservá tu lugar' },
  },
];

const buscar = (lista, id) => lista.find((item) => item.id === id);

// Sugerencias para un objetivo. Si el material no tiene voz, reemplaza
// lo que depende de una transcripción.
export function sugerirPara(objetivoId, materialId) {
  const objetivo = buscar(OBJETIVOS, objetivoId);
  if (!objetivo) return null;

  const sugerencia = { ...objetivo.sugerencia };
  const material = buscar(MATERIALES, materialId);

  if (material && !material.tieneVoz) {
    if (buscar(SUBTITULOS, sugerencia.subtitulos).requiereVoz) sugerencia.subtitulos = 'clave';
    if (buscar(GANCHOS, sugerencia.gancho).requiereVoz) sugerencia.gancho = 'resultado';
    if (sugerencia.musica === 'ninguna') sugerencia.musica = 'app';
  }
  return sugerencia;
}
