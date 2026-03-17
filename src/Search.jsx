import React, { useState } from "react";

function Search({ getRecipes }) {
  const [dish, setDish] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    getRecipes(dish);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Search dish..."
        value={dish}
        onChange={(e) => setDish(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}

export default Search;