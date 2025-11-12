import { useEffect, useState } from "react";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://api.quotable.io/random"); //comment if I want to see the error
      if (!response.ok) {
        throw new Error("Failed to fetch quote");
      }
      const data = await response.json();
      setQuote(data);
    } catch (err) {
      setError("Could not retrieve quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  if (loading) {
    return (
      <div className="app">
        <img
          src="https://cdn-icons-png.flaticon.com/512/4211/4211708.png"
          alt="Loading"
          width="80"
        />
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          border: "2px solid red",
          color: "red",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <p>{error}</p>
        <button onClick={fetchQuote}>Try Again</button>
      </div>
    );
  }

  return (
    <div
      style={{
        background: "black",
        color: "white",
        textAlign: "center",
        padding: "30px",
        borderRadius: "10px",
      }}
    >
      <blockquote style={{ fontStyle: "italic", fontSize: "1.5rem" }}>
        "{quote?.content}"
      </blockquote>
      <p>— {quote?.author}</p>
      <button onClick={fetchQuote}>Get New Quote</button>
    </div>
  );
}

export default App;
