-- Create Client Table
CREATE TABLE IF NOT EXISTS client (
    id SERIAL PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    telephone VARCHAR(20)
);

-- Create Chambre Table
CREATE TABLE IF NOT EXISTS chambre (
    id SERIAL PRIMARY KEY,
    type VARCHAR(50) NOT NULL,
    prix DECIMAL(10, 2) NOT NULL,
    disponible BOOLEAN DEFAULT TRUE
);

-- Create Reservation Table
CREATE TABLE IF NOT EXISTS reservation (
    id SERIAL PRIMARY KEY,
    client_id INTEGER REFERENCES client(id),
    chambre_id INTEGER REFERENCES chambre(id),
    date_debut DATE NOT NULL,
    date_fin DATE NOT NULL,
    preferences TEXT
);

-- Insert initial data for Chambres
INSERT INTO chambre (type, prix, disponible) VALUES 
('Simple', 50.00, true),
('Simple', 50.00, true),
('Double', 80.00, true),
('Double', 80.00, true),
('Suite', 150.00, true);
