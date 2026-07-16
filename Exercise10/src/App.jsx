function App() {
  const offices = [
    {
      id: 1,
      name: "Prestige Tech Park",
      rent: 45000,
      address: "Bangalore",
    },
    {
      id: 2,
      name: "WeWork Embassy",
      rent: 75000,
      address: "Hyderabad",
    },
    {
      id: 3,
      name: "SmartWorks",
      rent: 60000,
      address: "Chennai",
    },
    {
      id: 4,
      name: "Regus",
      rent: 35000,
      address: "Pune",
    },
  ];

  return (
      <div style={{ padding: "30px" }}>
        <h1 style={{ textAlign: "center" }}>Office Space Rental App</h1>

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
            <th>Office Name</th>
            <th>Location</th>
            <th>Rent (₹)</th>
          </tr>
          </thead>

          <tbody>
          {offices.map((office) => (
              <tr key={office.id}>
                <td>{office.name}</td>
                <td>{office.address}</td>
                <td
                    style={{
                      color: office.rent < 60000 ? "red" : "green",
                      fontWeight: "bold",
                    }}
                >
                  ₹{office.rent}
                </td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;