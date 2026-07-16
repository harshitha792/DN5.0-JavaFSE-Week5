function App() {
  const events = [
    {
      id: 1,
      name: "React Workshop",
      date: "20-Jul-2026",
      venue: "Bangalore",
    },
    {
      id: 2,
      name: "Java FSE Bootcamp",
      date: "25-Jul-2026",
      venue: "Hyderabad",
    },
    {
      id: 3,
      name: "Spring Boot Seminar",
      date: "30-Jul-2026",
      venue: "Chennai",
    },
    {
      id: 4,
      name: "Hackathon",
      date: "05-Aug-2026",
      venue: "Pune",
    },
  ];

  return (
      <div style={{ padding: "30px" }}>
        <h1 style={{ textAlign: "center" }}>Event Management App</h1>

        <table
            border="1"
            cellPadding="10"
            style={{
              margin: "20px auto",
              borderCollapse: "collapse",
              width: "80%",
            }}
        >
          <thead>
          <tr>
            <th>Event</th>
            <th>Date</th>
            <th>Venue</th>
          </tr>
          </thead>

          <tbody>
          {events.map((event) => (
              <tr key={event.id}>
                <td>{event.name}</td>
                <td>{event.date}</td>
                <td>{event.venue}</td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;