import React from "react";

function Recipe({ recipe }) {
  return (
    <div style={{ border: "1px solid gray", margin: "20px", padding: "10px" }}>
      <h2>{recipe.strMeal}</h2>

      <img src={recipe.strMealThumb} width="200" />

      <p>
        <strong>Category:</strong> {recipe.strCategory}
      </p>

      <a href={recipe.strSource} target="_blank">
        View Full Recipe
      </a>
    </div>
  );
}

export default Recipe;