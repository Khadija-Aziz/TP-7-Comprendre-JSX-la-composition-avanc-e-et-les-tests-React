import { render, screen, fireEvent } from "@testing-library/react";
import React, { useState } from "react";

// Composant simple de formulaire
const Form = () => {
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.elements.name.value;
    if (!value) setError("Le champ est requis");
    else setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" />
      <button type="submit">Submit</button>
      {error && <p>{error}</p>}
    </form>
  );
};

test("affiche une erreur si le champ est vide", () => {
  render(<Form />);
  fireEvent.click(screen.getByText(/submit/i));
  expect(screen.getByText(/le champ est requis/i)).toBeInTheDocument();
});