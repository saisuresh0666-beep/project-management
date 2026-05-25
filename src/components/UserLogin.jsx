import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const UserLogin = () => {

  const user = {
    email: 'user@gmail.com',
    password: 'user123'
  }
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [login, setLogin] = useState('')

  const loginHandler = () => {

    if (email === user.email && password === user.password) {

      setLogin('Login Success')
      navigate('/project')
    } else {

      setLogin('Invalid Email or Password')

    }
  }

  return (
    <div>

      <h1>User Login</h1>

      <input
        type='text'
        placeholder='type your email'
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type='password'
        placeholder='type your password'
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={loginHandler}>
        Login
      </button>

      <h3>{login}</h3>

    </div>
  )
}

export default UserLogin