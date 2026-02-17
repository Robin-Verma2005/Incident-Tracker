# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

-# 🚨 Incident Tracker (Full Stack Project)

A full-stack Incident Management System built using **React.js (Frontend)**, **Django REST Framework (Backend)**, and **MySQL (Database)**.

This project allows users to create, view, update, and manage incidents efficiently.

---

## 🛠 Tech Stack

### 🔹 Frontend
- React.js
- Axios
- React Hooks
- CSS

### 🔹 Backend
- Django
- Django REST Framework
- CORS Headers

### 🔹 Database
- MySQL

---

## 📌 Features

- Create new incidents
- View all incidents
- Update incident details
- Filter/search incidents
- REST API integration
- MySQL database storage

---

# 📂 Project Structure

```
incident-tracker/
│
├── backend/        # Django Project
│   ├── incidents/
│   ├── settings.py
│   └── manage.py
│
├── frontend/       # React App
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

---

# ⚙️ Backend Setup (Django + MySQL)

## 1️⃣ Clone the repository

```bash
git clone <your-repo-link>
cd incident-tracker/backend
```

## 2️⃣ Create Virtual Environment

```bash
python -m venv venv
venv\Scripts\activate   # Windows
```

## 3️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

## 4️⃣ Configure MySQL Database

Update `settings.py`:

```python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'incident_db',
        'USER': 'root',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '3306',
    }
}
```

## 5️⃣ Run Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

## 6️⃣ Start Backend Server

```bash
python manage.py runserver
```

Backend runs at:

```
http://localhost:8000/
```

API Endpoint:

```
http://localhost:8000/api/incidents/
```

---

# 🎨 Frontend Setup (React)

## 1️⃣ Navigate to frontend folder

```bash
cd ../frontend
```

## 2️⃣ Install Dependencies

```bash
npm install
```

## 3️⃣ Start React App

```bash
npm start
```

Frontend runs at:

```
http://localhost:3000/
```

---

# 🔗 API Integration

Axios configuration:

```javascript
const API = axios.create({
  baseURL: "http://localhost:8000/api",
});
```

Example API call:

```javascript
API.get("/incidents/")
```

---

# 🧪 Testing API

Open browser:

```
http://localhost:8000/api/incidents/
```

If JSON appears → Backend is working.

Check browser console in React app to confirm data fetch.

---

# 🚀 Future Improvements

- User Authentication (JWT)
- Role-based Access
- Pagination
- Deployment (Render / Railway)
- Dashboard Analytics

---

# 👨‍💻 Author

Robin Verma  
Full Stack Developer (React + Django + MySQL)

---

# 📜 License

Assignment