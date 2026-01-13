import React, { useState, useContext } from 'react'
import { Container, Row, Col, Form, FormGroup, Button } from 'reactstrap'
import { Link, useNavigate } from 'react-router-dom'

import '../styles/login.css'
import registerImg from '../assets/images/register.png'
import userIcon from '../assets/images/user.png'
import { AuthContext } from './../context/AuthContext'
import { BASE_URL } from './../utils/config'
import CardBorder from '../components/CardBorder/CardBorder'

const Register = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user', // default role
  })

  const { dispatch } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setCredentials((prev) => ({
      ...prev,
      [e.target.id || e.target.name]: e.target.value,
    }))
  }

  const handleClick = async (e) => {
    e.preventDefault()

    try {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      })

      const result = await res.json()

      if (!res.ok) {
        return alert(result.message)
      }

      dispatch({ type: 'REGISTER_SUCCESS' })
      navigate('/login')
    } catch (err) {
      alert(err.message)
    }
  }

  return (
    <section>
      <Container>
        <Row>
          <Col lg='8' className='m-auto'>
            <div className='login__container d-flex justify-content-between'>
              <div className='login__img'>
                <img src={registerImg} alt='Register' />
              </div>

              <div className='login__form-wrapper register__form'>
                <CardBorder />
                <div className='login__form'>
                  <div className='user'>
                    <img src={userIcon} alt='User Icon' />
                  </div>
                  <h2>Register</h2>

                  <Form onSubmit={handleClick}>
                    <FormGroup>
                      <input
                        type='text'
                        placeholder='Username'
                        required
                        id='username'
                        onChange={handleChange}
                      />
                    </FormGroup>
                    <FormGroup>
                      <input
                        type='email'
                        placeholder='Email'
                        required
                        id='email'
                        onChange={handleChange}
                      />
                    </FormGroup>
                    <FormGroup>
                      <input
                        type='password'
                        placeholder='Password'
                        required
                        id='password'
                        onChange={handleChange}
                      />
                    </FormGroup>
                    <FormGroup className='role__select'>
                      <span>Select Role:</span>
                      <div className='radio__group'>
                        <label>
                          <input
                            type='radio'
                            name='role'
                            value='user'
                            checked={credentials.role === 'user'}
                            onChange={handleChange}
                          />
                          User
                        </label>
                        <label>
                          <input
                            type='radio'
                            name='role'
                            value='admin'
                            checked={credentials.role === 'admin'}
                            onChange={handleChange}
                          />
                          Admin
                        </label>
                      </div>
                    </FormGroup>
                    <Button className='btn secondary__btn auth__btn' type='submit'>
                      Create Account
                    </Button>
                  </Form>
                  <p>
                    Already have an account? <Link to='/login'>Login now</Link>
                  </p>
                </div>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  )
}

export default Register
