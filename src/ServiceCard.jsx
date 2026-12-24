
import React from 'react'
import { Link } from 'react-router-dom'
import { Car, IdCard, GraduationCap, ArrowRight } from 'lucide-react'

const icons = { Acte: IdCard, Transport: Car, Educație: GraduationCap }

export default function ServiceCard({
  service,
  children,
  isFavorite = false,
  onToggleFavorite
}) {
  const Icon = icons[service.category]

  return <article>
    <div className="tag"><Icon size={22}/>{service.category}</div>
    <h3>{service.title}</h3>
    <p>{service.description}</p>

    <div className="bottom">
      <span>{service.fee === 0 ? 'Gratuit' : service.fee + ' lei'}</span>
      <Link to={'/servicii/' + service.id}>
        Detalii <ArrowRight size={17}/>
      </Link>
    </div>

    {onToggleFavorite && (
      <button onClick={() => onToggleFavorite(service.id)}>
        {isFavorite ? 'Elimină din favorite' : 'Adaugă la favorite'}
      </button>
    )}

    {children}
  </article>
}
