-- 1. Create the Database
IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'EquipmentMS')
BEGIN
    CREATE DATABASE EquipmentMS;
END
GO

USE EquipmentMS;
GO

-- 2. Create Locations Table
IF OBJECT_ID('Locations', 'U') IS NULL 
BEGIN
    CREATE TABLE Locations (
        LocationID INT PRIMARY KEY IDENTITY(1,1),
        LocationName NVARCHAR(100) NOT NULL,
        Building NVARCHAR(100) NOT NULL,
        Floor INT NOT NULL
    );
END

-- 3. Create Categories Table
IF OBJECT_ID('Categories', 'U') IS NULL
BEGIN
    CREATE TABLE Categories (
        CategoryID INT PRIMARY KEY IDENTITY(1,1),
        CategoryName NVARCHAR(100) NOT NULL,
        Description NVARCHAR(255)
    );
END

-- 4. Create Equipment Table
IF OBJECT_ID('Equipment', 'U') IS NULL
BEGIN
    CREATE TABLE Equipment (
        EquipmentID INT PRIMARY KEY IDENTITY(1,1),
        EquipmentName NVARCHAR(100) NOT NULL,
        SerialNumber NVARCHAR(50) NOT NULL UNIQUE,
        CategoryID INT NOT NULL,
        LocationID INT NOT NULL,
        PurchaseDate DATETIME2 NOT NULL,
        Status NVARCHAR(20) NOT NULL 
            CHECK (Status IN ('Active', 'InActive', 'Broken', 'OutDated')),
        
        CONSTRAINT FK_Equipment_Categories FOREIGN KEY (CategoryID) 
            REFERENCES Categories(CategoryID),
        CONSTRAINT FK_Equipment_Locations FOREIGN KEY (LocationID) 
            REFERENCES Locations(LocationID)
    );
END
GO