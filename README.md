# React + ASP.NET Core + SQL Server E-commerce Project



## Backend

* ASP.NET Core Web API
* Entity Framework Core
* SQL Server
* JWT Authentication
* Role-based authorization

## Frontend

* React
* Axios
* React Router

## Features

* Register and login
* Product listing and search
* Add to cart
* Place order
* View orders
* Admin can add products

## How to run backend

1. Open terminal in `backend/EcommerceApi`
2. Update `appsettings.json` with your SQL Server connection string if needed.
3. Run:

```bash
   dotnet restore
   dotnet ef migrations add InitialCreate
   dotnet ef database update
   dotnet run
   ```

4. Swagger should open at `https://localhost:7043/swagger`

## How to run frontend

1. Open terminal in `frontend`
2. Run:

```bash
   npm install
   npm start
   ```

3. Frontend should open at `http://localhost:3000`

## Create admin user

1. Register a normal user from frontend.
2. In SQL Server run:

```sql
   UPDATE Users SET Role = 'Admin' WHERE Email = 'admin@gmail.com';
   ```

## Sample product SQL

```sql
INSERT INTO Products (Name, Category, Price, Stock, ImageUrl, Description)
VALUES
('Paracetamol', 'Tablet', 100, 50, 'https://via.placeholder.com/150', 'Pain relief medicine'),
('Vitamin C', 'Supplement', 250, 30, 'https://via.placeholder.com/150', 'Immunity booster'),
('Cough Syrup', 'Syrup', 350, 20, 'https://via.placeholder.com/150', 'Relief for cough');
```

## 

