import { useState } from 'react'
import { format } from 'date-fns'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const count = useState(0)

  return (
    
    <div className="clock-container">
      <div className="clock-display">
        <p>{format(new Date(), 'HH:mm:ss')}</p>
      </div>
    </div>
  );
}

export default App
