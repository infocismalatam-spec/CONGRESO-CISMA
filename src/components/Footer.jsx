import site from '../data/sitio.json'
import {Img, src} from '../util.jsx'
export default function Footer(){
  const p = site.pie_de_pagina
  return (<footer className="pie">
    <div className="dec izq" style={{backgroundImage:`url(${src(p.decoracion_izquierda)})`}}/>
    <div className="dec der" style={{backgroundImage:`url(${src(p.decoracion_derecha)})`}}/>
    <div className="fila"><div><h4>{p.titulo}</h4>
      <div className="ct">{p.contactos.map((c,i)=><div key={i}><span className="ic">{c.icono}</span><span><small>{c.etiqueta}</small>{c.valor}</span></div>)}</div></div>
      <div className="lg">{p.logos.map((l,i)=><Img key={i} s={l.imagen} alt={l.descripcion}/>)}</div></div>
    <p className="copy">{p.derechos}</p></footer>)
}
