-- Source for data/employees.db, which scripts/build-db.mjs builds from this
-- file. Edit employees here; the .db file is not committed.
CREATE TABLE employees (
	eid TEXT PRIMARY KEY NOT NULL,
	first_name TEXT NOT NULL,
	last_name TEXT,
	home_address TEXT,
	email TEXT NOT NULL
);

INSERT INTO employees (eid, first_name, last_name, home_address, email) VALUES
	('0925', 'Luke', 'Skywalker', '3787 Hamill Dr, Tatooine', 'lskywalker@starwars.com'),
	('0402', 'Obi-Wan', 'Kenobi', '6884 Guinness St, Stewjon', 'okenobi@starwars.com'),
	('0713', 'Han', 'Solo', '5254 Ford Ave, Corellia', 'hsolo@starwars.com'),
	('0519', 'Chewbacca', NULL, '6396 Mayhew Rd, Kashyyyk', 'chewbacca@starwars.com'),
	('1021', 'Leia', 'Organa', '7592 Fisher Ln, Alderaan', 'lorgana@starwars.com'),
	('0419', 'Anakin', 'Skywalker', '3105 Christensen Blvd, Tatooine', 'askywalker@starwars.com'),
	('0117', 'Darth', 'Vader', '1134 Jones Ct, Mustafar', 'dvader@starwars.com'),
	('1127', 'Corran', 'Horn', '8407 Stackpole Way, Corellia', 'chorn@starwars.com'),
	('0607', 'Qui-Gon', 'Jinn', '8466 Neeson Pl, Coruscant', 'qjinn@starwars.com');
