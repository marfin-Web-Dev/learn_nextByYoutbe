"use client";

import { useEffect, useState } from "react";

type Recipe = {
  id: number;
  title: string;
  body: string;
};

export default function CookRecipe() {
  const [recipe, setRecipe] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );
        if (!response) {
          throw new Error("FAILED TO FETCH");
        }
        const data = await response.json();
        setRecipe(data);
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("Unknow error");
        }
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, []);

  if (loading) return <div>Loading...</div>;

  if (error) return <div>{error}</div>;

  return (
    <ul>
      {recipe.map((recipe) => (
        <li
          className="p-4 bg-white shadow-md rounded-lg text-black"
          key={recipe.id}
        >
          <div className="font-bold">{recipe.id}</div>
          <div className="text-sm">{recipe.title}</div>
          <br />
          <div>{recipe.body}</div>
        </li>
      ))}
    </ul>
  );
}
