import React from "react";
import CharacterList from "./components/CharacterList";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  const characters = window?.appData?.characters;
  const data = window?.appData;

  return (
    <div className="background-container">
      <Header />
      <CharacterList characters={characters} data={data} />
      <Footer />
    </div>
  );
}