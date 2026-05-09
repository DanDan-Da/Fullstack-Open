require('dotenv').config()

const express = require('express')
const Person = require('./models/person')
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

app.get('/api/persons', (req, res) => {
  Person.find({}).then((persons) => {
    res.json(persons)
  })
})

app.get('/api/persons/:id', (req, res, next) => {
    Person.findById(req.params.id)
        .then(person => {
            if (person) {
                res.json(person)
            } else {
                res.status(404).end()
            }
        })
        .catch(error => next(error))
})

// Lisäys
app.post('/api/persons', (req, res, next) => {
  const name = req.body.name
  const number = req.body.number

  if (!name || !number) {
    return res.status(400).json({ error: 'name and number are required' })
  }

  const person = new Person({ name: name, number: number })

  person.save().then(savedPerson => {
    res.status(201).json(savedPerson)
  })
    .catch(error => next(error))
})

app.put('/api/persons/:id', (req, res, next) => {
  const { name, number } = req.body

  Person.findById(req.params.id)
      .then(person => {
        if (person === null || person === undefined) {
          return res.status(404).json({ error: 'No such person' })
        }

        person.name = name
        person.number = number

        return person.save().then(savedPerson => {
          res.json(savedPerson)
        })
      })
      .catch(error => {next(error)})
})

// Poisto
app.delete('/api/persons/:id', (req, res, next) => {
  Person.findByIdAndDelete(req.params.id)
      .then(result => {
        res.status(204).end()
      })
      .catch(error => next(error))
})

app.get('/info', (req, res) => {
  Person.find({}).then((persons) => {
    const phoneListLength = persons.length
    const time = new Date()

    res.send(`
      <p>Phonebook has info for ${phoneListLength} people</p>
      <p>${time}</p>
    `)
  })
})

const errorHandler = (error, request, response, next) => {
  console.error(error.message)

  if (error.name === 'CastError') {
    return response.status(400).send({ error: 'malformatted id' })
  } else if (error.name === 'ValidationError') {
      return response.status(400).json({ error: error.message })
  }

  next(error)
}

app.use(errorHandler)

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
