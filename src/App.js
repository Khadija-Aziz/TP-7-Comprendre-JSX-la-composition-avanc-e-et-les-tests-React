// src/App.js
import React from "react";
import JSXDemo from "./JSXDemo";
import ButtonWithLogging from "./ButtonWithLogging";
import withTimestamp from "./withTimestamp";
import FilterList from "./FilterList";
import DataLoader from "./DataLoader";
import MonCouter from "./MonCouter";
import Greeting from "./Greeting";


function Message({ message, timestamp }) {
  return (
    <div>
      <p>{message}</p>
      <small>Rendered at: {timestamp}</small>
    </div>
  );
}


const MessageWithTimestamp = withTimestamp(Message);

function App() {
  const fruits = ["orange", "pomme", "pomme de terre", "Mango"];
  const names = ["Khaija", "Oumayma", "Najia"]; // Pour Greeting

  return (
    <div style={{ maxWidth: "700px", margin: "2rem auto", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>TP JSX et Composition</h1>

    
      <section style={{ marginBottom: "2rem" }}>
        <h2>Hello JSXDemo</h2>
        <JSXDemo />
      </section>

      
      <section style={{ marginBottom: "2rem" }}>
        <h2>Button with Logging</h2>
        <ButtonWithLogging label="Cliquer ici" />
      </section>

     
      <section style={{ marginBottom: "2rem" }}>
        <h2>Message with Timestamp</h2>
        <MessageWithTimestamp message="Bonjour KHADIJA !" />
      </section>

      
      <section style={{ marginBottom: "2rem" }}>
        <h2>Liste filtrable (Render Props)</h2>
        <FilterList items={fruits}>
          {(filteredItems) => (
            <ul>
              {filteredItems.map((fruit) => (
                <li key={fruit}>{fruit}</li>
              ))}
            </ul>
          )}
        </FilterList>
      </section>

     
      <section style={{ marginBottom: "2rem" }}>
        <h2>Exemple de DataLoader</h2>
        <DataLoader
          render={(data) => (
            <ul>
              {data.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          )}
        />
      </section>

      
      <section style={{ marginBottom: "2rem" }}>
        <h2>Compteur</h2>
        <MonCouter />
      </section>

      
      <section style={{ marginBottom: "2rem" }}>
        <h2>Greeting</h2>
        {names.map((name) => (
          <Greeting key={name} name={name} />
        ))}
      </section>
    </div>
  );
}

export default App;
