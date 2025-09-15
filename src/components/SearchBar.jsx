import React, { useState, useEffect } from "react"; // DETTE ER CHAT, SE OG FIKS
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./SearchBar.css"; // Lag denne etterpå hvis du vil style
import { BASE_URL } from "../utils/baseUrl";

function SearchBar() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      if (query.length === 0) {
        setResults([]);
        return;
      }

      try {
        const res = await axios.get(`${BASE_URL}/api/users/search?query=${query}`);
        setResults(res.data);
      } catch (err) {
        console.error("Feil under søk:", err);
      }
    };

    const delayDebounce = setTimeout(() => {
      fetchUsers();
    }, 300); // debounce så det ikke spammer API-et

    return () => clearTimeout(delayDebounce);
  }, [query]);

  const handleSelect = (userId) => {
    setQuery("");       // nullstill søk
    setResults([]);     // skjul dropdown
    navigate(`/profile/${userId}`);
  };

  return (
    <div className="search-container">
      <input
        className="ZingSearch"
        type="text"
        placeholder="Søk..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {results.length > 0 && (
        <ul className="dropdown">
          {results.map((user) => (
            <li key={user.id} onClick={() => handleSelect(user.id)}>
              {user.firstName} {user.lastName}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;

