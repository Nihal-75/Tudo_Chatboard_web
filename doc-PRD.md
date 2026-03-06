# Product Requirements Document (PRD)
**Project Name:** Todo Application  
**Tech Stack:** MERN (MongoDB, Express.js, React.js, Node.js) + Tailwind CSS  
**Document Version:** 1.0  

---

## 1. Project Overview
Ek simple, fast aur responsive Todo application jahan users apne daily tasks ko manage kar sakein. Har user ka apna ek secure account hoga jisme wo sirf apne banaye hue todos dekh aur edit kar payega.



[Image of MERN stack architecture diagram]


---

## 2. Tech Stack Definition
* **Frontend:** React.js (with JSX), React Router (for routing).
* **Styling:** Tailwind CSS (utility-first styling ke liye).
* **Backend:** Node.js, Express.js (REST API framework).
* **Database:** MongoDB (data storage) with Mongoose (ODM).
* **Authentication:** JWT (JSON Web Tokens) aur Bcrypt.js (password hashing ke liye).

---

## 3. Core Features & User Stories

### 3.1 Authentication (Auth)
* **User Registration:** Naya user email, password aur naam ke sath account bana sakta hai.
* **User Login:** Existing user email aur password ke through securely login kar sakta hai.
* **User Logout:** User session end kar sakta hai.
* *Note:* Private routes implement kiye jayenge taaki bina login ke koi main Todo page access na kar sake.

### 3.2 Todo Management (CRUD Operations)
* **Create:** Logged-in user naya task add kar sakta hai.
* **Read:** User ko apne saare tasks ek list format me dikhenge.
* **Update:** * User task ka text edit kar sakta hai.
    * User task ko "Completed" ya "Pending" mark kar sakta hai.
* **Delete:** User kisi bhi unwanted task ko delete kar sakta hai.

---

## 4. Database Schema (MongoDB / Mongoose)

### 4.1 User Schema
| Field | Type | Constraints |
| :--- | :--- | :--- |
| `_id` | ObjectId | Auto-generated |
| `name` | String | Required |
| `email` | String | Required, Unique |
| `password` | String | Required (Hashed) |
| `createdAt` | Date | Default: Date.now |

### 4.2 Todo Schema
| Field | Type | Constraints |
| :--- | :--- | :--- |
| `_id` | ObjectId | Auto-generated |
| `user` | ObjectId | Ref: 'User', Required |
| `title` | String | Required |
| `isCompleted` | Boolean | Default: false |
| `createdAt` | Date | Default: Date.now |

---

## 5. API Endpoints

### Auth Routes (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | Register a new user | No |
| `POST` | `/login` | Authenticate user & get token | No |

### Todo Routes (`/api/todos`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Get all todos for logged-in user | Yes |
| `POST` | `/` | Create a new todo | Yes |
| `PUT` | `/:id` | Update todo (edit text/status) | Yes |
| `DELETE` | `/:id` | Delete a specific todo | Yes |

---

## 6. Frontend UI/UX Flow
1.  **Landing/Login Page:** Clean UI jahan user login ya register kar sake (Tailwind flex/grid use karke centered form).
2.  **Dashboard/Todo Page:**
    * Top Navbar (Logout button ke sath).
    * Input field + "Add" button naye tasks ke liye.
    * List of Todos jisme har item ke sath Edit, Delete aur Checkbox (complete mark karne ke liye) ke icons honge.
3.  **Responsiveness:** Tailwind CSS ki `sm:`, `md:`, `lg:` classes use karke mobile aur desktop dono ke liye optimize kiya jayega.

---

## 7. Future Enhancements (V2)
* Filter tasks (All, Completed, Pending).
* Due dates for tasks.
* Dark Mode toggle using Tailwind dark variant.