const { ApolloServer } = require('@apollo/server');
const { startStandaloneServer } = require('@apollo/server/standalone');
const { Pool } = require('pg');

const typeDefs = `#graphql
  type Client {
    id: ID!
    nom: String!
    prenom: String!
    email: String!
    telephone: String
  }

  type Chambre {
    id: ID!
    type: String!
    prix: Float!
    disponible: Boolean!
  }

  type Reservation {
    id: ID!
    client: Client!
    chambre: Chambre!
    dateDebut: String!
    dateFin: String!
    preferences: String
  }

  input ClientInput {
    id: ID
    nom: String!
    prenom: String!
    email: String!
    telephone: String
  }

  type Query {
    getReservation(id: ID!): Reservation
    getAllReservations: [Reservation]
  }

  type Mutation {
    createReservation(client: ClientInput!, chambreType: String!, dateDebut: String!, dateFin: String!, preferences: String!): Reservation
    deleteReservation(id: ID!): Boolean
  }
`;

const pool = new Pool({
  user: process.env.DB_USER || 'admin',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'hotel_reservation',
  password: process.env.DB_PASSWORD || 'password',
  port: 5432,
});

const resolvers = {
  Query: {
    getReservation: async (_, { id }) => {
      const res = await pool.query('SELECT * FROM reservation WHERE id = $1', [id]);
      if (res.rows.length === 0) return null;
      const reservation = res.rows[0];
      
      const clientRes = await pool.query('SELECT * FROM client WHERE id = $1', [reservation.client_id]);
      const chambreRes = await pool.query('SELECT * FROM chambre WHERE id = $1', [reservation.chambre_id]);

      return {
        ...reservation,
        dateDebut: reservation.date_debut.toISOString().split('T')[0],
        dateFin: reservation.date_fin.toISOString().split('T')[0],
        client: clientRes.rows[0],
        chambre: chambreRes.rows[0],
      };
    },
    getAllReservations: async () => {
        // Implement if needed for debug
        return [];
    }
  },
  Mutation: {
    createReservation: async (_, { client, chambreType, dateDebut, dateFin, preferences }) => {
      // 1. Handle Client
      let clientId;
      const clientCheck = await pool.query('SELECT id FROM client WHERE email = $1', [client.email]);
      if (clientCheck.rows.length > 0) {
        clientId = clientCheck.rows[0].id;
      } else {
        const newClient = await pool.query(
          'INSERT INTO client (nom, prenom, email, telephone) VALUES ($1, $2, $3, $4) RETURNING id',
          [client.nom, client.prenom, client.email, client.telephone]
        );
        clientId = newClient.rows[0].id;
      }

      // 2. Handle Chambre (Simplified for benchmark)
      let chambreId;
      // Just pick the first available one of type or create simplified logic
      // Ideally we should select an available room.
      const chambreRes = await pool.query('SELECT id FROM chambre WHERE type = $1 LIMIT 1', [chambreType]);
        if (chambreRes.rows.length > 0) {
            chambreId = chambreRes.rows[0].id;
        } else {
             // Create one if none exists (for demo)
             const newChambre = await pool.query('INSERT INTO chambre (type, prix, disponible) VALUES ($1, $2, $3) RETURNING id', [chambreType, 100.0, true]);
             chambreId = newChambre.rows[0].id;
        }

      // 3. Create Reservation
      const res = await pool.query(
        'INSERT INTO reservation (client_id, chambre_id, date_debut, date_fin, preferences) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [clientId, chambreId, dateDebut, dateFin, preferences]
      );
      
      const reservation = res.rows[0];
      
      // Fetch details for return
       const clientFinal = await pool.query('SELECT * FROM client WHERE id = $1', [clientId]);
       const chambreFinal = await pool.query('SELECT * FROM chambre WHERE id = $1', [chambreId]);

      return {
        ...reservation,
        id: reservation.id,
        dateDebut: reservation.date_debut.toISOString().split('T')[0], // simplistic date handling
        dateFin: reservation.date_fin.toISOString().split('T')[0],
        client: clientFinal.rows[0],
        chambre: chambreFinal.rows[0]
      };
    },
    deleteReservation: async (_, { id }) => {
        await pool.query('DELETE FROM reservation WHERE id = $1', [id]);
        return true;
    }
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

startStandaloneServer(server, {
  listen: { port: 4000 },
}).then(({ url }) => {
  console.log(`🚀  Server ready at: ${url}`);
});
