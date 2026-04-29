const express = require('express')
const app = express()

app.use(express.json())

const phoneList = [
  {
    id: '1',
    name: 'Arto Hellas',
    number: '040-123456',
  },
  {
    id: '2',
    name: 'Ada Lovelace',
    number: '39-44-5323523',
  },
  {
    id: '3',
    name: 'Dan Abramov',
    number: '12-43-234345',
  },
  {
    id: '4',
    name: 'Mary Poppendieck',
    number: '39-23-6423122',
  },
]

app.get('/api/persons', (req, res) => {
  res.json(phoneList)
})

app.get('/api/persons/:id', (req, res) => {
  const id = req.params.id
  const person = phoneList.find((p) => p.id === id)

  if (!person) {
    return res.status(404).json({ error: 'No phone found' })
  }

  return res.json(person)
})

app.get('/info', (req, res) => {
  const phoneListLength = phoneList.length
  const time = new Date()

  res.send(`
    <p>Phonebook has info for ${phoneListLength} people</p>
    <p>${time}</p>
  `)
})

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
