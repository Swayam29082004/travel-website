import React from 'react'

export default function DestinationCard({trip}){
  return (
    <article className="card">
      <img src={trip.image || `https://source.unsplash.com/600x400/?${trip.slug},landscape`} alt={trip.title} />
      <h3>{trip.title}</h3>
      <p style={{color:'#555'}}>{trip.short}</p>
      <p style={{fontWeight:700}}>From ₹{trip.price}</p>
    </article>
  )
}
