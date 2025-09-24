DROP TABLE IF EXISTS "cafes";
DROP TABLE IF EXISTS "caracteristiques";
DROP TABLE IF EXISTS "pays";



CREATE TABLE IF NOT EXISTS 'cafes' {
  "id" SERIAL PRIMARY KEY,
  "referecences" VARCHAR(128) UNIQUE,
  "nom" VARCHAR(100) NOT NULL,
  "description" TEXT NOT NULL,
  "prix_kilo" DECIMAL(10, 2) NOT NULL,
  "disponibilite" BOOLEAN DEFAULT TRUE,
  "pays_id" INT NOT NULL,
  "caracteristique_id" INT NOT NULL,
  -- clés étrangères :
  FOREIGN KEY (pays_id) REFERENCES Pays(id),
  FOREIGN KEY (caracteristique_id) REFERENCES caracteristiques(id)
};

CREATE TABLE IF NOT EXIST 'pays' {
  "id" SERIAL PRIMARY KEY,
  "nom_pays" VARCHAR(100) UNIQUE NOT NULL
};

CREATE TABLE IF NOT EXIST 'caracteristiques' {
  "id" SERIAL PRIMARY KEY,
  "nom_caractere" VARCHAR(100) NOT NULL
};