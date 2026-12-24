
import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'

export default function Favorites({ favoriteIds, onToggleFavorite }) {
  const favoriteServices = services.filter(service =>
    favoriteIds.includes(service.id)
  )

  return <>
    <h1>Servicii favorite</h1>

    {favoriteServices.length === 0 ? (
      <>
        <p>Nu ai niciun serviciu la favorite.</p>
        <Link to="/">Vezi catalogul</Link>
      </>
    ) : (
      <div className="grid">
        {favoriteServices.map(service => (
          <ServiceCard
            key={service.id}
            service={service}
            isFavorite={true}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>
    )}
  </>
}
