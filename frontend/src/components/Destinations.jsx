import React, {useEffect, useState} from 'react'
import { fetchTrips } from '../api'
import DestinationCard from './DestinationCard'

export default function Destinations(){
  const [trips, setTrips] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    fetchTrips().then(data=>{
      setTrips(data)
      setLoading(false)
    }).catch(()=> setLoading(false))
  },[])

  if(loading) return <div>Loading...</div>

  return (
    <section>
      <h1>Destinations</h1>
      <div className="grid" style={{marginTop:12}}>
        {trips.map(t => <DestinationCard key={t.id} trip={t} />)}
      </div>
    </section>
  )
}
