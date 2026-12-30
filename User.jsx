
import React from 'react'
import './User.css'

function User({ user }) {

  return (
    <div className="user">

      <div className="circle">
        {user.name.charAt(0)}
      </div>

      <h2>{user.name}</h2>

      <p>📧 {user.email}</p>

      <p>📞 {user.phone}</p>

      <button>View Profile</button>

    </div>
  )
}

export default User
