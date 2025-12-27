import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function AdminDashboard({ setUser, students, setStudents }) {
  const [activeTab, setActiveTab] = useState('add')
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rollNumber: '',
    math: '',
    science: '',
    english: '',
    history: ''
  })
  const navigate = useNavigate()

  // Fetch students from backend
  useEffect(() => {
    fetchStudents()
  }, [])

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/students', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      if (response.ok) {
        const data = await response.json()
        setStudents(data)
      }
    } catch (error) {
      console.error('Error fetching students:', error)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch('http://localhost:5000/api/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          rollNumber: formData.rollNumber,
          math: parseInt(formData.math),
          science: parseInt(formData.science),
          english: parseInt(formData.english),
          history: parseInt(formData.history)
        })
      })

      if (response.ok) {
        const newStudent = await response.json()
        setStudents([...students, newStudent])
        setFormData({
          name: '',
          email: '',
          rollNumber: '',
          math: '',
          science: '',
          english: '',
          history: ''
        })
        alert('Student added successfully!')
      } else {
        const error = await response.json()
        alert(error.message || 'Error adding student')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error adding student')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (studentId) => {
    if (!confirm('Are you sure you want to delete this student?')) return
    
    try {
      const token = localStorage.getItem('token')
      const response = await fetch(`http://localhost:5000/api/students/${studentId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })

      if (response.ok) {
        setStudents(students.filter(student => student._id !== studentId))
        alert('Student deleted successfully!')
      } else {
        alert('Error deleting student')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error deleting student')
    }
  }

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <div className="dashboard">
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>Admin Panel</h2>
        </div>
        <nav className="sidebar-nav">
          <button 
            className={`nav-btn ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            Add Student
          </button>
          <button 
            className={`nav-btn ${activeTab === 'view' ? 'active' : ''}`}
            onClick={() => setActiveTab('view')}
          >
            View Students
          </button>
          <button onClick={handleLogout} className="nav-btn logout">
            Logout
          </button>
        </nav>
      </div>
      
      <div className="main-content">
        {activeTab === 'add' && (
          <div className="content-section">
            <div className="section-header">
              <h2>Add New Student</h2>
              <p>Enter student details and marks</p>
            </div>
            
            <div className="form-container">
              <form onSubmit={handleSubmit}>
                <div className="form-grid">
                  <div className="input-group">
                    <label>Student Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter full name"
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Enter email"
                      required
                    />
                  </div>
                  <div className="input-group">
                    <label>Roll Number</label>
                    <input
                      type="text"
                      name="rollNumber"
                      value={formData.rollNumber}
                      onChange={handleInputChange}
                      placeholder="Enter roll number"
                      required
                    />
                  </div>
                </div>
                
                <div className="marks-section">
                  <h3>Subject Marks (Out of 100)</h3>
                  <div className="form-grid">
                    <div className="input-group">
                      <label>Mathematics</label>
                      <input
                        type="number"
                        name="math"
                        value={formData.math}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        placeholder="0-100"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>Science</label>
                      <input
                        type="number"
                        name="science"
                        value={formData.science}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        placeholder="0-100"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>English</label>
                      <input
                        type="number"
                        name="english"
                        value={formData.english}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        placeholder="0-100"
                        required
                      />
                    </div>
                    <div className="input-group">
                      <label>History</label>
                      <input
                        type="number"
                        name="history"
                        value={formData.history}
                        onChange={handleInputChange}
                        min="0"
                        max="100"
                        placeholder="0-100"
                        required
                      />
                    </div>
                  </div>
                </div>
                
                <button type="submit" className="submit-btn" disabled={loading}>
                  {loading ? 'Adding...' : 'Add Student'}
                </button>
              </form>
            </div>
          </div>
        )}
        
        {activeTab === 'view' && (
          <div className="content-section">
            <div className="section-header">
              <h2>Students List</h2>
              <p>Total students: {students.length}</p>
            </div>
            
            {students.length === 0 ? (
              <div className="empty-state">
                <p>No students added yet. Add your first student to get started.</p>
              </div>
            ) : (
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Roll No</th>
                      <th>Math</th>
                      <th>Science</th>
                      <th>English</th>
                      <th>History</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map(student => (
                      <tr key={student._id}>
                        <td>{student.name}</td>
                        <td>{student.rollNumber}</td>
                        <td>{student.math}</td>
                        <td>{student.science}</td>
                        <td>{student.english}</td>
                        <td>{student.history}</td>
                        <td><strong>{student.totalMarks}</strong></td>
                        <td>
                          <span className={`status-badge ${student.status?.toLowerCase() || 'fail'}`}>
                            {student.status || 'Fail'}
                          </span>
                        </td>
                        <td>
                          <button 
                            onClick={() => handleDelete(student._id)}
                            className="delete-btn"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard