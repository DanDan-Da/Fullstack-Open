import { useEffect, useState } from "react";
import personService from "./Backendin omaosio/Ihmiset";

// filter-komponentti,
const Filter = ({ filter, onChange }) => (
  <div>
    Search for a person!: <input value={filter} onChange={onChange} />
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
const Persons = ({ persons, deletePerson }) => (
  <div>
    {persons.map((person) => (
      <div key={person.id}>
        {person.name} {person.number}
        <button onClick={() => deletePerson(person.id)}>delete</button>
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
    personService.fetchUrl().then((data) => {
      setPersons(data);
    });
  }, []);

  // Uuden henkilön lisääminen,
  const newPerson = (event) => {
    event.preventDefault();

    const alreadyAddedPerson = persons.find(
      (person) => person.name === newName,
    );

    // Tarkistaa onko nimi jo olemassa backenidssä.
    if (alreadyAddedPerson) {
      const confirmNumberChange = window.confirm(
        `${newName} is already added to Phonebook, replace the old number with a new one?`,
      );

      if (!confirmNumberChange) {
        return;
      }

      const changedPersonInformation = {
        ...alreadyAddedPerson,
        number: phoneNumber,
      };
      personService
        .update(alreadyAddedPerson.id, changedPersonInformation)
        .then((returnedPerson) => {
          setPersons(
            persons.map((person) =>
              person.id === alreadyAddedPerson.id ? returnedPerson : person,
            ),
          );
          setNewName("");
          setPhoneNumber("");
        });
      return;
    }

    const personInformation = {
      name: newName,
      number: phoneNumber,
    };
    // Lisää tyypin tiedot Backendii!
    personService.create(personInformation).then((returnedPerson) => {
      setPersons(persons.concat(returnedPerson));
      setNewName("");
      setPhoneNumber("");
    });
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
  // Poistaa tyypin pois
  const deletePerson = (id) => {
    personService.remove(id).then(() => {
      setPersons(persons.filter((person) => person.id !== id));
    });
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

      <Persons persons={personsToShow} deletePerson={deletePerson} />
    </div>
  );
};

export default App;
