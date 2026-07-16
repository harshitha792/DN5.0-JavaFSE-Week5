import { useState } from "react";

function App() {
    const [loggedIn, setLoggedIn] = useState(false);

    const flights = [
        {
            id: 1,
            from: "Bangalore",
            to: "Delhi",
            fare: 4500,
        },
        {
            id: 2,
            from: "Hyderabad",
            to: "Mumbai",
            fare: 3800,
        },
        {
            id: 3,
            from: "Chennai",
            to: "Kolkata",
            fare: 5200,
        },
        {
            id: 4,
            from: "Pune",
            to: "Goa",
            fare: 2800,
        },
    ];

    return (
        <div style={{ padding: "30px", textAlign: "center" }}>
            <h1>Ticket Booking App</h1>

            <button
                onClick={() => setLoggedIn(!loggedIn)}
                style={{
                    padding: "10px 20px",
                    marginBottom: "20px",
                    cursor: "pointer",
                }}
            >
                {loggedIn ? "Logout" : "Login"}
            </button>

            <table
                border="1"
                cellPadding="10"
                style={{
                    margin: "auto",
                    borderCollapse: "collapse",
                    width: "80%",
                }}
            >
                <thead>
                <tr>
                    <th>From</th>
                    <th>To</th>
                    <th>Fare</th>
                    <th>Booking</th>
                </tr>
                </thead>

                <tbody>
                {flights.map((flight) => (
                    <tr key={flight.id}>
                        <td>{flight.from}</td>
                        <td>{flight.to}</td>
                        <td>₹{flight.fare}</td>
                        <td>
                            {loggedIn ? (
                                <button>Book Ticket</button>
                            ) : (
                                <span>Please Login</span>
                            )}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;