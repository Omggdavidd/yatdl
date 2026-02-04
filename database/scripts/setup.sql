USE template_db;

-- DROP TABLES (in dependency order)
DROP TABLE IF EXISTS facility;
DROP TABLE IF EXISTS facility_type;
DROP TABLE IF EXISTS municipality;
DROP TABLE IF EXISTS province;

-- CREATE TABLE: PROVINCE
CREATE TABLE IF NOT EXISTS province (
    code CHAR(2) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    population INT
);
-- CREATE TABLE: MUNICIPALITY
CREATE TABLE IF NOT EXISTS municipality (
    municipality_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    province_code CHAR(2),
    population INT,
    FOREIGN KEY (province_code) REFERENCES province(code)
);

-- CREATE TABLE: FACILITY_TYPE
CREATE TABLE IF NOT EXISTS facility_type (
    facility_type_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL
);

-- CREATE TABLE: FACILITY
CREATE TABLE IF NOT EXISTS facility (
    facility_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    facility_type_id INT,
    address VARCHAR(255),
    city VARCHAR(255),
    municipality_id INT,
    province_code CHAR(2),
    latitude DECIMAL(10, 6),
    longitude DECIMAL(10, 6),
    source_id VARCHAR(255),
    FOREIGN KEY (facility_type_id) REFERENCES facility_type(facility_type_id),
    FOREIGN KEY (municipality_id) REFERENCES municipality(municipality_id),
    FOREIGN KEY (province_code) REFERENCES province(code)
);
