function App() {
  const players = [
    { id: 1, name: "Virat Kohli", runs: 13848 },
    { id: 2, name: "Rohit Sharma", runs: 11168 },
    { id: 3, name: "Shubman Gill", runs: 2400 },
    { id: 4, name: "KL Rahul", runs: 2800 },
    { id: 5, name: "Hardik Pandya", runs: 1900 },
  ];

  return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h1>Cricket Players</h1>

        <table
            border="1"
            cellPadding="10"
            style={{
              margin: "20px auto",
              borderCollapse: "collapse",
              width: "60%",
            }}
        >
          <thead>
          <tr>
            <th>ID</th>
            <th>Player</th>
            <th>Runs</th>
          </tr>
          </thead>

          <tbody>
          {players.map((player) => (
              <tr key={player.id}>
                <td>{player.id}</td>
                <td>{player.name}</td>
                <td>{player.runs}</td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;