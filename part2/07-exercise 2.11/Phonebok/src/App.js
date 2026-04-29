import { useEffect, useState } from "react";
import axios from "axios";

// filter-komponentti,
const Filter = ({ filter, onChange }) => (
  <div>
    filter shown with: <input value={filter} onChange={onChange} />
  </div>
);

// Lisää henkilön.
const PersonForm = ({
  submition,
  newName,
  changedName,
  phoneNumber,
  changedphonenumber,
}) => (
  <form onSubmit={submition}>
    <div>
      name: <input value={newName} onChange={changedName} />
    </div>
    <div>
      phonenumber: <input value={phoneNumber} onChange={changedphonenumber} />
    </div>
    <div>
      <button type="submit">add</button>
    </div>
  </form>
);

// Lista henkilöistä.
const Persons = ({ persons }) => (
  <div>
    {persons.map((person) => (
      <div key={person.id}>
        {person.name} {person.number}
      </div>
    ))}
  </div>
);

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [filter, setFilter] = useState("");

  useEffect(() => {
    axios.get("http://localhost:3001/persons").then((res) => {
      setPersons(res.data);
    });
  }, []);

  // Uuden henkilön lisääminen,
  const newPerson = (event) => {
    event.preventDefault();

    // Tarkistaa onko nimi jo olemassa.
    if (persons.some((person) => person.name === newName)) {
      alert(`${newName} is already added to Phonebook`);
      return;
    }

    const personInformation = {
      name: newName,
      id: String(persons.length + 1),
      number: phoneNumber,
    };

    // Lisää henkilö listaan.
    setPersons(persons.concat(personInformation));
    setNewName("");
    setPhoneNumber("");
  };

  // Puhelinnumero osio.
  const handleNumberChange = (event) => {
    const value = event.target.value;
    if (/^[+0-9]*$/.test(value)) {
      setPhoneNumber(value);
    } else {
      alert("You can only use numbers.");
    }
  };

  // Suodattaa henkilöt.
  const personsToShow = filter
    ? persons.filter((person) =>
        person.name.toLowerCase().includes(filter.toLowerCase()),
      )
    : persons;

  return (
    <div>
      <h2>Phonebook</h2>

      <Filter
        filter={filter}
        onChange={(event) => setFilter(event.target.value)}
      />

      <h4>Add a new information</h4>

      <PersonForm
        submition={newPerson}
        newName={newName}
        changedName={(event) => setNewName(event.target.value)}
        phoneNumber={phoneNumber}
        changedphonenumber={handleNumberChange}
      />

      <h2>Numbers</h2>

      <Persons persons={personsToShow} />
    </div>
  );
};

export default App;
