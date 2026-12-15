// Convierte rutas de imagen: URLs completas se dejan igual; "imagenes/..." se busca en /public
export const src = p => /^(https?:|data:)/.test(p) ? p : import.meta.env.BASE_URL + p
// Imagen con respaldo si no hay internet
export const Img = ({s, alt = '', ...r}) =>
  <img src={src(s)} alt={alt} loading="lazy" onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = src('imagenes/fotos/2026_1.svg') }} {...r}/>
