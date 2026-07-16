function App() {
  const students = [
    { id: 1, name: "Harshitha", course: "Java FSE", status: "Completed" },
    { id: 2, name: "Rahul", course: "React", status: "In Progress" },
    { id: 3, name: "Ananya", course: "Spring Boot", status: "Completed" },
    { id: 4, name: "Kiran", course: "SQL", status: "Pending" },
  ];

  return (
      <div style={{ padding: "30px" }}>
        <h1 style={{ textAlign: "center" }}>Cohort Dashboard</h1>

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
            <th>Course</th>
            <th>Status</th>
          </tr>
          </thead>

          <tbody>
          {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.course}</td>
                <td>{student.status}</td>
              </tr>
          ))}
          </tbody>
        </table>
      </div>
  );
}

export default App;