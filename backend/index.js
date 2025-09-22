const express = require('express')
const cors = require('cors')
const path = require('path')
const trips = require('./data/trips.json')

const app = express()
app.use(cors())
app.use(express.json())

// API
app.get('/api/trips', (req, res) => res.json(trips))
app.get('/api/trips/:id', (req, res) => {
  const t = trips.find(x => x.id === req.params.id)
  if(!t) return res.status(404).json({error:'Not found'})
  res.json(t)
})

// Optional: serve frontend build if you place it in ../frontend/dist
if(process.env.SERVE_STATIC === 'true'){
  const buildPath = path.join(__dirname, '..', 'frontend', 'dist')
  app.use(express.static(buildPath))
  app.get('*', (req,res)=> res.sendFile(path.join(buildPath,'index.html')))
}

const port = process.env.PORT || 4000
app.listen(port, ()=> console.log('Server running on', port))
