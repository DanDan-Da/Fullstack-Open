// Mongoosen lisäys.
const mongoose = require('mongoose')
// process.argv tarkastus.
console.log(process.argv)

if (process.argv.length < 3) {
  console.log('give password as argument')
  process.exit(1)
}
// Salasana!
const password = process.argv[2]

// Yhteyden luominen Mangoon.
const url = `mongodb+srv://myappuser:${password}@cluster0.lc8lvx0.mongodb.net/phonebookApp?retryWrites=true&w=majority`

mongoose.set('strictQuery', false)
mongoose.connect(url, { family: 4 })

// Scheman asetus.
const personSchema = new mongoose.Schema({
  name: String,
  number: String,
})

//Scheman Malli.
const Person = mongoose.model('Person', personSchema)

if (process.argv.length === 3) {
  console.log('phonebook:')
  Person.find({}).then((result) => {
    result.forEach((person) => {
      console.log(`${person.name} ${person.number}`)
    })
    mongoose.connection.close()
  })
} else if (process.argv.length === 5) {
  const person = new Person({
    name: process.argv[3],
    number: process.argv[4],
  })

  person.save().then((result) => {
    console.log('person saved!')
    mongoose.connection.close()
  })
} else {
  console.log(
    'Usage: node mongo.js <password> OR node mongo.js <password> <name> <number>',
  )
  process.exit(1)
}
