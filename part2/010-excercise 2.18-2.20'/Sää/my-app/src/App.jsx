import { useState, useEffect } from "react";

const CountryDetails = ({ country }) => {
  const [weather, setWeather] = useState(null);
  const capital = country.capital[0];
  const apiKey = import.meta.env.VITE_WEATHER_KEY;

  useEffect(() => {
    fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${apiKey}&units=metric`
    )
        .then((res) => res.json())
        .then((data) => setWeather(data));
  }, [capital]);

  return (
      <div>
        <h1>{country.name.common}</h1>
        <p>Pääkaupunki: {capital}</p>
        <p>Pinta-ala: {country.area} km²</p>
        <h3>Kielet</h3>
        <ul>
          {Object.values(country.languages).map((lang) => (
              <li key={lang}>{lang}</li>
          ))}
        </ul>
        <img
            src={country.flags.png}
            alt={`Lippu: ${country.name.common}`}
            width={150}
        />

        {weather && weather.main && (
            <div>
              <h3>Sää kaupungissa {capital}</h3>
              <p>Lämpötila: {weather.main.temp} °C</p>
              <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                  alt={weather.weather[0].description}
              />
              <p>Tuuli: {weather.wind.speed} m/s</p>
            </div>
        )}
      </div>
  );
};

const App = () => {
  const [countries, setCountries] = useState([]);
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://studies.cs.helsinki.fi/restcountries/api/all")
        .then((res) => res.json())
        .then((data) => setCountries(data));
  }, []);

  const filtered = countries.filter((country) =>
      country.name.common.toLowerCase().includes(filter.toLowerCase())
  );

  const renderResults = () => {
    if (filter === "") return null;

    if (filtered.length > 10) {
      return <p>Liian monta tulosta, tarkenna hakua.</p>;
    }

    if (filtered.length === 1) {
      return <CountryDetails country={filtered[0]} />;
    }

    return (
        <ul>
          {filtered.map((country) => (
              <li key={country.name.common}>
                {country.name.common}
                <button
                    onClick={() =>
                        setSelected(
                            country.name.common === selected ? null : country.name.common
                        )
                    }
                >
                  {country.name.common === selected ? "piilota" : "näytä"}
                </button>
                {country.name.common === selected && (
                    <CountryDetails country={country} />
                )}
              </li>
          ))}
        </ul>
    );
  };

  return (
      <div>
        <div>
          hae maita{" "}
          <input value={filter} onChange={(e) => setFilter(e.target.value)} />
        </div>
        {renderResults()}
      </div>
  );
};

export default App;
