import { useState } from 'react'
import logo from '../assets/logo.png'
import './Navbar.css'

function Navbar() {
  return (
    <>
      <nav>
        <section className='navSection1'>
            <img src={logo} className="logo" alt="React logo" />
              </section>
              <section className='navSection2'>
                  <button>About</button>
                  <button>Login</button>
              </section>
      </nav>
    </>
  );
}

export default Navbar