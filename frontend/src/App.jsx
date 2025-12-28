import { useState } from 'react'

function App() {
    return (
        <div style={{ padding: '20px' }}>
            <h1>Hotel Reservation Benchmark</h1>
            <p>Please use the k6 scripts in <code>benchmarks/</code> to run the performance tests.</p>
            <p>Services:</p>
            <ul>
                <li>Spring Boot (REST): <a href="http://localhost:8080/api/reservations">Link</a></li>
                <li>Spring Boot (SOAP): <a href="http://localhost:8080/ws/reservations.wsdl">WSDL</a></li>
                <li>GraphQL: <a href="http://localhost:4000">Apollo Playground</a></li>
                <li>Grafana: <a href="http://localhost:3000">Dashboard</a></li>
            </ul>
        </div>
    )
}

export default App
