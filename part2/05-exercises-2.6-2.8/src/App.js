import { useState } from "react";

const App = () => {
  const [persons, setPersons] = useState([{ name: "Arto Hellas" }]);
  const [newName, setNewName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const newPerson = (event) => {
    event.preventDefault();

    if (persons.some((person) => person.name === newName)) {
      alert(`${newName} is already added to Phonebook`);
      return;
    }

    const personInformation = {
      name: newName,
      id: String(persons.length + 1),
      number: phoneNumber,
    };

    setPersons(persons.concat(personInformation));
    setNewName("");
    setPhoneNumber("");
  };

  return (
    <div>
      <h2>Phonebook</h2>

      <form onSubmit={newPerson}>
        <div>
          name:{" "}
          <input
            value={newName}
            onChange={(event) => setNewName(event.target.value)}
          />
        </div>

        <div>
          phonenumber:{" "}
          <input
            value={phoneNumber}
            onChange={(event) => {
              const value = event.target.value;

              if (/^[+0-9]*$/.test(value)) {
                setPhoneNumber(value);
              } else {
                alert("You can only use numbers.");
              }
            }}
          />
        </div>

        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>

      {persons.map((person) => (
        <div key={person.id}>
          {person.name} {person.number}
        </div>
      ))}
    </div>
  );
};

export default App;
