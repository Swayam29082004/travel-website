import React from 'react'
import { Link } from 'react-router-dom'

export default function Home(){
  return (
    <section>
      <div className="hero">
        <div>
          <h1>Explore beautiful places with Travelly</h1>
          <p>Handpicked trips, local guides and unforgettable experiences. Browse our featured destinations.</p>
          <Link to="/destinations" className="cta">Browse Destinations</Link>
        </div>
        <img src="https://source.unsplash.com/800x600/?travel,beach" alt="travel" style={{borderRadius:12,maxWidth:480}}/>
      </div>

      <h2 style={{marginTop:30}}>Why Travelly?</h2>
      <div className="grid" style={{marginTop:12}}>
        <div className="card">
          <h3>Local Experts</h3>
          <p>Local guides who know the best spots.</p>
        </div>
        <div className="card">
          <h3>Carefully Curated</h3>
          <p>We only show quality experiences.</p>
        </div>
        <div className="card">
          <h3>Easy Booking</h3>
          <p>Simple booking flow and receipts.
          </p>
        </div>
      </div>
    </section>
  )
}
