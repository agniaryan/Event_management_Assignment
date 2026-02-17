# Event_management_Assignment

A full-stack web application built using **Spring Boot + MySQL (Backend)** and **HTML, CSS, JavaScript (Frontend)**.

This system allows users to register, login, view products, and allows admin users to manage products.

---

## 🚀 Technologies Used

### 🔹 Backend
- Java 21
- Spring Boot 4
- Spring Data JPA
- MySQL
- Hibernate
- REST APIs

### 🔹 Frontend
- HTML5
- CSS3
- JavaScript (Fetch API)
- LocalStorage (Session handling)

---

## 🏗 Project Architecture

The project follows **MVC Architecture**:

- **Model** → Entity Classes (User, Product, Order, etc.)
- **Repository** → JPA Repositories
- **Service** → Business Logic Layer
- **Controller** → REST Controllers

Frontend communicates with backend using REST APIs.

---

## 👥 User Roles

### 👤 USER
- Register
- Login
- View Products

### 👑 ADMIN
- Login
- Add Products
- Delete Products
- View Products

---

## 📌 Features Implemented

✅ User Registration  
✅ User Login  
✅ Role-Based Authentication  
✅ Admin Product Management (Add/Delete)  
✅ Product Listing  
✅ REST API Integration  
✅ Exception Handling  
✅ MySQL Database Integration  
✅ Responsive UI Design  
✅ MVC Architecture  

---

## 🗃 Database Schema

### 1️⃣ Users Table
- id (PK)
- name
- email (Unique)
- password
- role (USER / ADMIN)

### 2️⃣ Product Table
- id (PK)
- name
- price

---

## 🔌 API Endpoints

### 🔐 Authentication APIs

| Method | Endpoint | Description |
|--------|---------|------------|
| POST | /api/auth/register | Register User |
| POST | /api/auth/login | Login User |

### 📦 Product APIs

| Method | Endpoint | Description |
|--------|---------|------------|
| GET | /api/products | Get All Products |
| POST | /api/products | Add Product (Admin) |
| DELETE | /api/products/{id} | Delete Product (Admin) |

---

### 🔹 Frontend Setup

1. Open frontend folder.
2. Open `index.html` in browser.
3. Make sure backend is running on `localhost:8080`.

---

## 👑 Admin Login Setup

To login as admin, update role in MySQL:

```sql
update users 
set role='ADMIN' 
where email='your_email';

