import React from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../assets/assets'

const Navbar = () => {
  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      padding: '15px 40px',
      borderBottom: '1px solid #ddd',
      backgroundColor: '#fff'
    }}>
      <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <img src={assets.logo} alt="Logo" style={{ height: '40px' }} />
        <span style={{ fontSize: '24px', fontWeight: 'bold', color: '#333' }}>Insiderjobs</span>
      </Link>
      <div style={{ display: 'flex', gap: '30px' }}>
        <Link to="/" style={{ textDecoration: 'none', color: '#333', fontSize: '16px' }}>Home</Link>
        <Link to="/apply-job/1" style={{ textDecoration: 'none', color: '#333', fontSize: '16px' }}>Apply Job</Link>
        <Link to="/applications" style={{ textDecoration: 'none', color: '#333', fontSize: '16px' }}>Applications</Link>
      </div>
    </div>
  )
}

export default Navbar
