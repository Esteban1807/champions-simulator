-- Script de inicializacion de la base de datos del Simulador Champions 26/27
-- Se ejecuta manualmente o mediante un job de inicializacion contra SQL Server

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = 'champions_db')
BEGIN
    CREATE DATABASE champions_db;
END
GO

USE champions_db;
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'equipos')
BEGIN
    CREATE TABLE equipos (
        id INT IDENTITY(1,1) PRIMARY KEY,
        nombre NVARCHAR(100) NOT NULL UNIQUE,
        pais NVARCHAR(100),
        fuerza_ofensiva INT DEFAULT 50,
        fuerza_defensiva INT DEFAULT 50
    );
END
GO

IF NOT EXISTS (SELECT * FROM sys.tables WHERE name = 'partidos')
BEGIN
    CREATE TABLE partidos (
        id INT IDENTITY(1,1) PRIMARY KEY,
        equipo_local_id INT NOT NULL FOREIGN KEY REFERENCES equipos(id),
        equipo_visitante_id INT NOT NULL FOREIGN KEY REFERENCES equipos(id),
        goles_local INT NULL,
        goles_visitante INT NULL,
        fase NVARCHAR(50) DEFAULT 'Fase de liga',
        simulado BIT DEFAULT 0
    );
END
GO

-- Datos de ejemplo (algunos equipos de la Champions)
IF NOT EXISTS (SELECT * FROM equipos)
BEGIN
    INSERT INTO equipos (nombre, pais, fuerza_ofensiva, fuerza_defensiva) VALUES
    ('Real Madrid', 'España', 90, 80),
    ('Manchester City', 'Inglaterra', 92, 85),
    ('Bayern Munich', 'Alemania', 88, 82),
    ('PSG', 'Francia', 85, 75),
    ('Inter de Milan', 'Italia', 80, 88),
    ('Liverpool', 'Inglaterra', 87, 80),
    ('Barcelona', 'España', 86, 78),
    ('Arsenal', 'Inglaterra', 83, 84);
END
GO
