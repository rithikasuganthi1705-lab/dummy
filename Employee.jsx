
import { useState } from 'react'
import "./Employee.css"

function EmployeeCard({ employee }) {

    const [isActive, setIsActive] = useState(employee.active)

    return (
        <div className="employee-card">

            <div className="employee-avatar">
                {employee.name.charAt(0)}
            </div>

            <h2>{employee.name}</h2>

            <p className="employee-id">EMP ID: {employee.id}</p>

            <div className="employee-info">
                <p><strong>Email:</strong> {employee.email}</p>
                <p><strong>Role:</strong> {employee.role}</p>
                <p><strong>Department:</strong> {employee.department}</p>
            </div>

            <div className="employee-status">
                <span className={isActive ? "active" : "inactive"}>
                    {isActive ? "● Active" : "● Inactive"}
                </span>
            </div>

            <button
                className="employee-btn"
                onClick={() => setIsActive(!isActive)}
            >
                {isActive ? "Deactivate" : "Activate"}
            </button>

        </div>
    )
}

function Employee({ employees }) {

    return (
        <section className="employee-section">

            <div className="section-heading">
                <span>OUR TEAM</span>
                <h1>Employee Management</h1>
                <p>Manage your team members and their work status.</p>
            </div>

            <div className="employee-grid">

                {employees.map((emp) => (
                    <EmployeeCard
                        key={emp.id}
                        employee={emp}
                    />
                ))}

            </div>

        </section>
    )
}

export default Employee
