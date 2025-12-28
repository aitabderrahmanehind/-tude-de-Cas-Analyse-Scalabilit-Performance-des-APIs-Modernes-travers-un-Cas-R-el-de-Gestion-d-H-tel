import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

// Configuration
export const options = {
    scenarios: {
        rest_api: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '30s', target: 10 },
                { duration: '1m', target: 50 },
                { duration: '30s', target: 0 },
            ],
            tags: { test_type: 'rest' },
            exec: 'restTest',
        },
        graphql_api: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '30s', target: 10 },
                { duration: '1m', target: 50 },
                { duration: '30s', target: 0 },
            ],
            tags: { test_type: 'graphql' },
            exec: 'graphqlTest', // Exec function for GraphQL
            startTime: '3m', // Run sequence
        },
        soap_api: {
            executor: 'ramping-vus',
            startVUs: 0,
            stages: [
                { duration: '30s', target: 10 },
                { duration: '1m', target: 50 },
                { duration: '30s', target: 0 },
            ],
            tags: { test_type: 'soap' },
            exec: 'soapTest',
            startTime: '6m',
        },
    },
};

const BASE_URL_SPRING = 'http://localhost:8080';
const BASE_URL_GRAPHQL = 'http://localhost:4000';

// Data for usage
const payload = JSON.stringify({
    client: {
        nom: 'Doe',
        prenom: 'John',
        email: 'john.doe@test.com',
        telephone: '1234567890'
    },
    chambre: {
        id: 1, // Assumptions
        type: 'Simple',
        prix: 50.0,
        disponible: true
    },
    dateDebut: '2023-01-01',
    dateFin: '2023-01-05',
    preferences: 'None'
});

const headers = { 'Content-Type': 'application/json' };

export function restTest() {
    // Create
    let res = http.post(`${BASE_URL_SPRING}/api/reservations`, payload, { headers });
    check(res, { 'status is 201': (r) => r.status === 201 });

    if (res.status === 201) {
        let id = res.json('id');
        // Get
        res = http.get(`${BASE_URL_SPRING}/api/reservations/${id}`);
        check(res, { 'status is 200': (r) => r.status === 200 });

        // Delete
        res = http.del(`${BASE_URL_SPRING}/api/reservations/${id}`);
        check(res, { 'status is 204': (r) => r.status === 204 });
    }
}

export function graphqlTest() {
    const mutation = `
    mutation {
      createReservation(
        client: { nom: "Doe", prenom: "Jane", email: "jane.doe@k6.com", telephone: "0987654321" },
        chambreType: "Double",
        dateDebut: "2023-02-01",
        dateFin: "2023-02-05",
        preferences: "Quiet"
      ) {
        id
      }
    }
  `;

    let res = http.post(BASE_URL_GRAPHQL, JSON.stringify({ query: mutation }), { headers });
    check(res, { 'status is 200': (r) => r.status === 200 });

    if (res.status === 200 && res.json('data.createReservation.id')) {
        let id = res.json('data.createReservation.id');

        const query = `
        query {
            getReservation(id: "${id}") {
                id
                client { nom }
            }
        }
      `;
        res = http.post(BASE_URL_GRAPHQL, JSON.stringify({ query: query }), { headers });
        check(res, { 'status is 200': (r) => r.status === 200 });
    }
}

export function soapTest() {
    const soapXml = `
    <soapenv:Envelope xmlns:soapenv="http://schemas.xmlsoap.org/soap/envelope/" xmlns:soap="http://benchmark.com/hotel/soap">
        <soapenv:Header/>
        <soapenv:Body>
            <soap:createReservationRequest>
                <soap:client>
                    <soap:nom>Smith</soap:nom>
                    <soap:prenom>Agent</soap:prenom>
                    <soap:email>agent@matrix.com</soap:email>
                    <soap:telephone>000000000</soap:telephone>
                </soap:client>
                <soap:chambreType>Suite</soap:chambreType>
                <soap:dateDebut>2023-03-01</soap:dateDebut>
                <soap:dateFin>2023-03-05</soap:dateFin>
                <soap:preferences>Red Pill</soap:preferences>
            </soap:createReservationRequest>
        </soapenv:Body>
    </soapenv:Envelope>`;

    let res = http.post(`${BASE_URL_SPRING}/ws`, soapXml, { headers: { 'Content-Type': 'text/xml' } });
    check(res, { 'status is 200': (r) => r.status === 200 });
}
