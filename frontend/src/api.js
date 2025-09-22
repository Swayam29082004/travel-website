import axios from 'axios'

const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000'

export async function fetchTrips() {
  const res = await axios.get(`${BASE}/api/trips`)
  return res.data
}

export async function fetchTrip(id) {
  const res = await axios.get(`${BASE}/api/trips/${id}`)
  return res.data
}
