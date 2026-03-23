function DataLoader({ render }) {
  const data = ['Khadija', 'Oumayma', 'Najia'];

  return <div>{render(data)}</div>;
}

export default DataLoader;