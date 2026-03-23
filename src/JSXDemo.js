function JSXDemo() {
  const elementJSX = <h1 className="titre">Bonjour tous le monde</h1>;

  return (
    <div>
      {elementJSX}
      <label htmlFor="champ">Entrez votre prenom :</label>
      <input id="champ" />
    </div>
  );
}

export default JSXDemo;