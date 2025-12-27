import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Login from './components/Login'
import Signup from './components/Signup'
import AdminDashboard from './components/AdminDashboard'
import StudentDashboard from './components/StudentDashboard'
import './App.css'

function App() {
  const [user, setUser] = useState(null)
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students')
    return savedStudents ? JSON.parse(savedStudents) : []
  })

  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students))
  }, [students])

  return (
    <Router>
      <div className="app">
        <Routes>
          <Route path="/" element={<Login setUser={setUser} students={students} />} />
          <Route path="/signup" element={<Signup />} />
          <Route 
            path="/admin" 
            element={user?.role === 'admin' ? <AdminDashboard setUser={setUser} students={students} setStudents={setStudents} /> : <Navigate to="/" />} 
          />
          <Route 
            path="/student" 
            element={user?.role === 'student' ? <StudentDashboard user={user} setUser={setUser} students={students} /> : <Navigate to="/" />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
