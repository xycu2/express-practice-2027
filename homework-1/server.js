import express from 'express'

const app = express()
/**
 *  Когда запускаем сервер этот массив names
 *  будет иницилизирован один раз за все время работы сервера
 */

const names = [
  'Alex', 'Demid', 'Dima',
  'Sasha', 'Pasha', 'Arina'
]

app.get('/', (req, res) => {
  res.send('OK')
})

app.get('/randomuser', (req, res) => {
  const id = Math.floor(Math.random() * 1000) + 1
  const randomId = Math.floor(Math.random() * names.length)
  const name = names[randomId]
  
  res.json({ id, name })
})



app.listen(3000, () => {
  console.log(`Listening to http://localhost:3000`)
})