import {Link, useParams, Navigate} from 'react-router-dom'
import {Img, src} from '../util.jsx'
const all = import.meta.glob('../data/congreso-*.json', {eager:true})
const data = Object.fromEntries(Object.entries(all).map(([k,v])=>[k.match(/congreso-(\d+)/)[1], v.default || v]))
const Titulo = ({e,t,s}) => <div className="cab"><span className="eyebrow">{e}</span><h2 className="h">{t}</h2>{s && <p className="muted">{s}</p>}</div>
export default function Congreso(){
  const {anio} = useParams(), d = data[anio]
  if(!d) return <Navigate to="/"/>
  const p=d.portada, r=d.resumen, cf=d.conferencistas, pr=d.programa, po=d.ponencias, ta=d.talleres, ga=d.galeria, dc=d.documentos
  const years = Object.keys(data).sort((a,b)=>b-a)
  return (<>
    <section className="portada" style={{backgroundImage:`linear-gradient(100deg,rgba(60,12,110,.94) 10%,rgba(216,27,138,.72)),url(${src(p.imagen_de_fondo)})`}}>
      <div className="fila"><div><span className="chip">{p.etiqueta}</span><h1>{p.titulo}</h1><p className="lema">{p.lema}</p>
        <div className="datos"><span>📍 {p.sede}</span><span>📅 {p.fecha}</span></div>
        <Link className="btn claro" to="/">← {p.texto_boton_volver}</Link></div></div>
    </section>
    <main className="c">
      <section className="sec resumen"><div><Titulo e={r.etiqueta} t={r.titulo}/>{r.parrafos.map((t,i)=><p className="lead" key={i}>{t}</p>)}</div><Img s={r.imagen} alt={r.titulo}/></section>
      <section className="cifras">{r.cifras.map((x,i)=><div key={i}><i>{x.icono}</i><b>{x.numero}</b><span>{x.etiqueta}</span></div>)}</section>

      <section className="sec"><Titulo e={cf.etiqueta} t={cf.titulo} s={cf.subtitulo}/>
        <div className="g g4">{cf.lista.map((x,i)=><div className="tar pers" key={i}><Img s={x.foto} alt={x.nombre}/><h3>{x.nombre}</h3><small>{x.cargo} · {x.pais}</small><p>“{x.charla}”</p></div>)}</div></section>

      <section className="sec"><Titulo e={pr.etiqueta} t={pr.titulo} s={pr.subtitulo}/>
        <div className="g g2">{pr.dias.map((dia,i)=><div className="tar" key={i}><h3 className="dia">{dia.nombre}</h3>
          {dia.actividades.map((a,j)=><div className="act" key={j}><b>{a.hora}</b><span>{a.actividad}<small>{a.lugar}</small></span></div>)}</div>)}</div></section>

      <section className="sec"><Titulo e={po.etiqueta} t={po.titulo} s={po.subtitulo}/>
        <div className="g g2">{po.lista.map((x,i)=><div className="pon" key={i}><span className="eje">{x.eje}</span><h3>{x.titulo}</h3><small>{x.autores}</small></div>)}</div></section>

      <section className="sec"><Titulo e={ta.etiqueta} t={ta.titulo} s={ta.subtitulo}/>
        <div className="g g3">{ta.lista.map((x,i)=><div className="tar" key={i}><Img s={x.imagen} alt={x.titulo}/><h3>{x.titulo}</h3><small>⏱ {x.duracion}</small><p>{x.descripcion}</p></div>)}</div></section>

      <section className="sec"><Titulo e={ga.etiqueta} t={ga.titulo} s={ga.subtitulo}/>
        <div className="g g3 gal">{ga.fotos.map((x,i)=><figure key={i}><Img s={x.imagen} alt={x.descripcion}/><figcaption>{x.descripcion}</figcaption></figure>)}</div></section>

      <section className="sec"><Titulo e={dc.etiqueta} t={dc.titulo}/>
        <div className="g g3">{dc.lista.map((x,i)=><div className="tar doc" key={i}><i>{x.icono}</i><h3>{x.nombre}</h3><p>{x.descripcion}</p><a className="btn" href={x.enlace}>{x.texto_boton}</a></div>)}</div></section>

      <section className="sec otros"><Titulo e={d.otros_congresos.etiqueta} t={d.otros_congresos.titulo}/>
        <div className="anios">{years.map(y=><Link key={y} className={y===anio?'on':''} to={`/congreso/${y}`}>{y}</Link>)}</div></section>
    </main></>)
}
