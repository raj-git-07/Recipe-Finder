import React, { useState } from "react";
import Search from "./Search";
import Recipe from "./Recipe";

function App() {
  const [recipes, setRecipes] = useState([]);

  const getRecipes = async (dish) => {
    const response = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${dish}`
    );

    const data = await response.json();
    setRecipes(data.meals || []);
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h1>🍲 Recipe Finder</h1>

      <Search getRecipes={getRecipes} />

      <div>
        {recipes.map((recipe) => (
          <Recipe key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default App;