DROP TABLE IF EXISTS "coffee";
DROP TABLE IF EXISTS "flavor";
DROP TABLE IF EXISTS "country";
DROP TABLE IF EXISTS "coffee_has_flavor";



CREATE TABLE 'coffee' (
  "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "reference" CHAR(9) NOT NULL UNIQUE,
  "name" VARCHAR (128) NOT NULL UNIQUE,
  "description" TEXT NOT NULL,
  "price" DECIMAL NOT NULL,
  "available" BOOLEAN NOT NULL,
  "country__id" INT REFERENCES "country" ("id")
);

CREATE TABLE 'country' (
  "id" INT GENERATED ALWAYS as IDENTITY PRIMARY KEY,
  "name" VARCHAR(128) NOT NULL UNIQUE
);

CREATE TABLE 'flavor' (
  "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "name" VARCHAR(128) NOT NULL UNIQUE
);

CREATE TABLE 'coffee_has_flavor' (
  "id" INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  "coffee_id" INT REFERENCES "coffee" ("id"),
  "flavor_id" INT REFERENCES "flavor" ("id")
);