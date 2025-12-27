import { useNavigate } from 'react-router-dom'

function StudentDashboard({ user, setUser, students }) {
  const navigate = useNavigate()
  
  const studentData = user.studentData
  
  if (!studentData) {
    return (
      <div className="student-dashboard">
        <div className="dashboard-header">
          <div className="header-content">
            <h1>Student Dashboard</h1>
            <p>Student data not found</p>
          </div>
          <button onClick={() => { setUser(null); navigate('/'); }} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    )
  }
  
  const totalMarks = studentData.totalMarks
  const percentage = ((totalMarks / 400) * 100).toFixed(1)
  const status = studentData.status

  const handleLogout = () => {
    setUser(null)
    navigate('/')
  }

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>Student Dashboard</h1>
          <p>Welcome back, {studentData.name}!</p>
        </div>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </div>
      
      <div className="dashboard-content">
        <div className="info-cards">
          <div className="info-card">
            <div className="card-header">
              <h3>Student Information</h3>
            </div>
            <div className="card-content">
              <div className="info-item">
                <span className="label">Full Name:</span>
                <span className="value">{studentData.name}</span>
              </div>
              <div className="info-item">
                <span className="label">Roll Number:</span>
                <span className="value">{studentData.rollNumber}</span>
              </div>
              <div className="info-item">
                <span className="label">Email:</span>
                <span className="value">{studentData.email}</span>
              </div>
            </div>
          </div>
          
          <div className="results-card">
            <div className="card-header">
              <h3>Academic Results</h3>
            </div>
            <div className="card-content">
              <div className="subjects-grid">
                <div className="subject-item">
                  <div className="subject-name">Mathematics</div>
                  <div className="subject-score">{studentData.math}/100</div>
                </div>
                <div className="subject-item">
                  <div className="subject-name">Science</div>
                  <div className="subject-score">{studentData.science}/100</div>
                </div>
                <div className="subject-item">
                  <div className="subject-name">English</div>
                  <div className="subject-score">{studentData.english}/100</div>
                </div>
                <div className="subject-item">
                  <div className="subject-name">History</div>
                  <div className="subject-score">{studentData.history}/100</div>
                </div>
              </div>
              
              <div className="summary-section">
                <div className="summary-item">
                  <span className="summary-label">Total Marks:</span>
                  <span className="summary-value">{totalMarks}/400</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Percentage:</span>
                  <span className="summary-value">{percentage}%</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Result:</span>
                  <span className={`result-status ${status.toLowerCase()}`}>
                    {status}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard