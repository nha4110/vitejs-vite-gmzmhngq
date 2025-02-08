import { useState } from "react";
import "./App.css";

function App() {
  // State for user balance and category filter
  const [balance, setBalance] = useState(0);
  const [filter, setFilter] = useState("All");

  // Function to update balance
  const updateBalance = (event: React.ChangeEvent<HTMLInputElement>) => {
    setBalance(Number(event.target.value));
  };

  // Function to set filter category
  const filterCollection = (category: string) => {
    setFilter(category);
  };

  return (
    <>
      <header id="menu-container">
        <nav id="leftside-menu">
          <a href="/index.html">🫂👁️🫦👁️</a>
        </nav>
        <nav id="rightside-menu">
          <a href="#">🔍 Search</a>
          <a href="/profile.html">👤 Profile</a>
        </nav>
      </header>

      <h1>NFT Marketplace</h1>

      <div id="user-balance-container">
        <p id="user-balance">Balance: {balance}</p>
        <input
          type="number"
          id="balance-input"
          min="0"
          max="10"
          value={balance}
          onChange={updateBalance}
        />
        <button>Update Balance</button>
      </div>

      <section id="filter">
        {["All", "Art", "Music", "Photography"].map((category) => (
          <button key={category} onClick={() => filterCollection(category)}>
            {category}
          </button>
        ))}
      </section>

      <section id="nft-collection">
        <p>Showing: {filter}</p>
      </section>
    </>
  );
}

export default App;
