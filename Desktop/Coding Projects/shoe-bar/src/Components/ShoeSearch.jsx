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
        const response = await searchShoes(query)
        setResults(response.hits)
     }catch {
setError("No shoes found, try again")
  } finally {
  setLoading(false);
  }
  } 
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
        <input type="text"
         className="searchBar"
         value={query}
         placeholder="Search by style, color, or type..."
         onChange={{(e) }} />
      </div>
      <div className="underLineTwo"></div>

    </div>
  );
}
