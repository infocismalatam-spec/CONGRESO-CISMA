import {Link} from 'react-router-dom'
import d from '../data/inicio.json'
import {Img} from '../util.jsx'
export default function Inicio(){
  const h = d.portada_principal, i = d.introduccion, s = d.sobre_el_congreso, m = d.memorias_por_anio
  return (<>
    <section className="hero"><div className="fila">
      <Img className="ilus" s={h.imagen} alt="Estudiantes trabajando en equipo"/>
      <div className="tx"><span className="eyebrow">{h.texto_pequeno}</span><h1>{h.titulo_grande}</h1>
        <p className="sede">{h.sede} · {h.pais}</p><span className="pill">📅 {h.fecha}</span></div>
    </div></section>

    <main className="c">
      <section className="sec dos"><div><span className="eyebrow">{i.etiqueta}</span><h2 className="h">{i.titulo}</h2><p className="lead">{i.texto}</p></div>
        <div><h3 className="h3">{s.titulo}</h3><p className="lead">{s.frase_corta}</p><p className="muted">{s.texto_largo}</p></div></section>
      <section className="cifras">{s.cifras.map((x,k)=><div key={k}><i>{x.icono}</i><b>{x.numero}</b><span>{x.etiqueta}</span></div>)}</section>

      <section className="sec"><span className="eyebrow">{m.etiqueta}</span><h2 className="h">{m.titulo}</h2><p className="muted">{m.subtitulo}</p>
        <div className="filas">{m.congresos.map(c=>(
          <article className="anio" key={c.anio}>
            <div><h3>Congreso {c.anio}</h3>
              <p className="meta"><span>📍 {c.sede}</span><span>📅 {c.fecha}</span></p>
              <p>{c.descripcion}</p>
              <Link className="btn" to={`/congreso/${c.anio}`}>{c.texto_boton} →</Link></div>
            <div className="fotos">{c.fotos.map((f,k)=><div className="foto" key={k}><Img s={f.imagen} alt={`Congreso ${c.anio}`}/></div>)}</div>
          </article>))}</div></section>
    </main></>)
}
