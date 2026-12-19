import {Link} from 'react-router-dom'
import d from '../data/inicio.json'
import {Img} from '../util.jsx'
const Cab = ({x}) => <div className="cab"><span className="eyebrow">{x.etiqueta}</span><h2 className="h">{x.titulo}</h2>{x.subtitulo && <p className="muted">{x.subtitulo}</p>}</div>
export default function Inicio(){
  const h = d.portada_principal, i = d.introduccion, s = d.sobre_el_congreso, m = d.memorias_por_anio, id = d.identidad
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

      <section className="sec dos"><div><span className="eyebrow">{id.objetivo.etiqueta}</span><h2 className="h">{id.objetivo.titulo}</h2><p className="lead">{id.objetivo.texto}</p></div>
        <div><span className="eyebrow">{id.mision.etiqueta}</span><h2 className="h">{id.mision.titulo}</h2><p className="lead">{id.mision.texto}</p></div></section>

      <section className="sec"><Cab x={id.equipo}/>
        <div className="g g4">{id.equipo.lista.map((p,i)=><div className="tar pers" key={i}><Img s={p.foto} alt={p.nombre}/><h3>{p.nombre}</h3><small>{p.cargo} · {p.pais}</small></div>)}</div></section>

      <section className="sec"><Cab x={id.lineas}/>
        <div className="g g3">{id.lineas.lista.map((l,i)=><div className="tar" key={i}><span className="ico">{l.icono}</span><h3>{l.titulo}</h3><p>{l.descripcion}</p></div>)}</div></section>

      <section className="sec"><Cab x={id.patrocinadores}/>
        <div className="g g4">{id.patrocinadores.lista.map((p,i)=><div className="tar logo" key={i}><h3>{p.nombre}</h3><small>{p.aporte}</small></div>)}</div></section>

      <section className="sec"><Cab x={id.auspiciadores}/>
        <div className="g g3">{id.auspiciadores.lista.map((a,i)=><div className="tar logo" key={i}>{a.logo && <Img className="lg" s={a.logo} alt={a.nombre}/>}<h3>{a.nombre}</h3><small>{a.pais}</small></div>)}</div></section>

      <section className="sec"><Cab x={id.embajadores}/>
        <div className="g g4">{id.embajadores.lista.map((e,i)=><div className="tar pers" key={i}><span className="avatar">{e.nombre.split(' ').map(w=>w[0]).join('')}</span><h3>{e.nombre}</h3><small>{e.bandera} Embajador/a · {e.pais}</small></div>)}</div></section>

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
