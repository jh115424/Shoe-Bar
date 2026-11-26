import { useState, useEffect } from "react";
import "./shoeSearch.css";
import { searchShoes } from "../api";

export default function ShoeSearch() {
  const [query, setQuery] = useState("");
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleClick = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await searchShoes(query);
      setResults(response.hits);
    } catch {
      setError("No shoes found, try again");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    const loadShoes = async () => {
      setLoading(true);
      try {
        const response = await searchShoes(query);
        setResults(response.hits);
      } catch {
        setError("No shoes found, try again");
      } finally {
        setLoading(false);
      }
    };

    loadShoes();
  }, [query]);

  return (
    <div className="searchContainer">
      <div className="searchMotto">
        <p className="heroTitle">Find your perfect pair</p>
        <p className="heroSub">Describe what you need - we'll find the shoe.</p>
      </div>

      <div className="searchBarContainer">
        <input
          type="text"
          className="searchBar"
          value={query}
          placeholder="Search by style, color, or type..."
          onChange={(e) => {
            setQuery(e.target.value);
          }}
        />
        <button type="button" onClick={handleClick} className="findButton">
          Search
        </button>
      </div>
      <div className="underLineTwo"></div>

      <p className="resultsLine">RESULTS FOR "{query}"</p>
      <p>{loading && "Loading...."}</p>
      {error && <p>{error}</p>}
      <div className="cardContainer">
        <div className="shoeCards">
          {results
            .filter((shoe) => shoe.tags.includes(query))
            .sort((a, b) => b.likes - a.likes)
            .map((shoe) => {
      return (<img src={shoe.webformatURL} key={shoe.id} />)
            })}
        </div>
      </div>
    </div>
  );
}

//  tags — descriptive keywords (this is what you’d filter by for heels, sneakers, boots, men, women)

// likes, views, downloads, comments — numbers you can sort by
// webformatURL — the image
// user — photographer name
// type — image type

// tags to filter, and you can let the user choose how to sort by likes, views, or downloads
