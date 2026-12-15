import {Link} from 'react-router-dom'
import site from '../data/sitio.json'
import {Img, src} from '../util.jsx'
export default function Header(){
  const e = site.encabezado, m = site.menu
  return (<header>
    <div className="top">
      <div className="dec izq" style={{backgroundImage:`url(${src(e.decoracion_izquierda)})`}}/>
      <div className="dec der" style={{backgroundImage:`url(${src(e.decoracion_derecha)})`}}/>
      <div className="fila">
        <div className="logos">
          {e.logos.map((l,i)=><Img key={i} s={l.imagen} alt={l.descripcion}/>)}
          <span className="raya"/>
          <h2><b>{e.titulo_numero}</b> {e.titulo}</h2>
        </div>
        <Img className="unir" s={e.logo_derecha.imagen} alt={e.logo_derecha.descripcion}/>
      </div>
    </div>
    <nav><div className="fila">{m.botones.map((b,i)=>b.desplegable
      ? <div className="dd" key={i}><span>{b.texto} ▾</span><div className="lista">{b.desplegable.map((s,j)=><Link key={j} to={s.enlace}>{s.texto}</Link>)}</div></div>
      : <Link key={i} to={b.enlace}>{b.texto}</Link>)}</div></nav>
  </header>)
}
