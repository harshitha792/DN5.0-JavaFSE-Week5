function App() {
  const employees = [
    { id: 101, name: "Harshal", department: "IT", salary: 50000 },
    { id: 102, name: "Rahul", department: "HR", salary: 45000 },
    { id: 103, name: "Sneha", department: "Finance", salary: 60000 },
    { id: 104, name: "Priya", department: "Marketing", salary: 55000 },
    { id: 105, name: "Arjun", department: "Sales", salary: 48000 },
  ];

  return (
      <div style={{ padding: "30px", textAlign: "center" }}>
        <h1>Employee Directory</h1>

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
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
          </thead>

          <tbody>
          {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.department}</td>
                <td>₹{emp.salary}</td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;