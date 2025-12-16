const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('GOT a GET request')
})

app.post('/items', (req, res) => {
  res.send('GOT a POST request')
})

app.put('/items/:id', (req, res) => {
  res.send('GOT a PUT request')
})

app.delete('/items/:id', (req, res) => {
  res.send('GOT a Delete request')
})


app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})
