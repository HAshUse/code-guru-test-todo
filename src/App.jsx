import { useState } from 'react'
import Greeting from './components/Greeting'
import './App.css'

function App() {
  const [name, setName] = useState('')
  const [isDarkMode, setIsDarkMode] = useState(false)

  const handleNameChange = (event) => {
    setName(event.target.value)
  }

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  return (
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>
      <div className="app-container">
        <h1>Welcome to Greeting App</h1>

        <div className="input-section">
          <label htmlFor="nameInput">Enter your name:</label>
          <input
            id="nameInput"
            type="text"
            value={name}
            onChange={handleNameChange}
            placeholder="Type your name here..."
            className="name-input"
          />
        </div>

        <button onClick={toggleTheme} className="theme-btn">
          {isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
        </button>

        <Greeting name={name} />
      </div>
    </div>
  )
}

export default App
