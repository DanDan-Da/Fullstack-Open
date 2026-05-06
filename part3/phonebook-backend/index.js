require('dotenv').config()

const express = require('express')
const app = express()
const cors = require('cors')
app.use(cors())
app.use(express.static('build'))

const morgan = require('morgan')
app.use(express.json())
morgan.token('body', (req) => JSON.stringify(req.body))
app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms :body'),
)

let phoneList = [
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

// Lisäys
app.post('/api/persons', (req, res) => {
  const name = req.body.name
  const number = req.body.number

  //Checking section
  if (!name || !number) {
    return res.status(400).json({ error: 'name and number are required' })
  }

  const personinList = phoneList.find((p) => p.name === name)
  if (personinList) {
    return res.status(404).json({
      error:
        'The name already exists in the phonelist. Pick another name please.',
    })
  }
  // Objekti
  const newPhone = {
    id: String(Math.floor(Math.random() * 1000)),
    name: name,
    number: number,
  }

  phoneList.push(newPhone)
  res.status(201).json(newPhone)
})

app.put('/api/persons/:id', (req, res) => {
  const id = req.params.id
  const { number } = req.body
  const person = phoneList.find((p) => p.id === id)

  if (!person) {
    return res.status(404).json({ error: 'No phone found' })
  }

  person.number = number
  res.json(person)
})

// Poisto
app.delete('/api/persons/:id', (req, res) => {
  const id = req.params.id
  const person = phoneList.find((p) => p.id === id)

  if (!person) {
    return res.status(404).json({ error: 'No phone found' })
  }

  phoneList = phoneList.filter((p) => p.id !== id)

  return res.status(204).end()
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
