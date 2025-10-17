import { useState } from 'react'
import heroImg from '../assets/heroImg.jpg'
import './Hero.css'

function Hero() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section className="content">
        <div className="section1">
          <h1>Listen to Crypto Markets</h1>
          <p>
            Real-time cryptocurrency prices delivered through audio streaming.
            Experience the market like never before with Narypto.
          </p>
        </div>
        <div className="section2">
          <img src={heroImg} className="heroImg" alt="React logo" />
        </div>
      </section>
    </>
  );
}

export default Hero