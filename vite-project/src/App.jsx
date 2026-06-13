import { useState } from 'react'
import './App.css'
import GreetingDisplay from './components/GreetingDisplay.jsx'
import LanguageButtons from './components/LanguageButtons.jsx'
import SizeButtons from './components/SizeButtons.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import ClickHistory from './components/ClickHistory.jsx'

const greetings = {
  English: 'Good Morning',
  Spanish: 'Buenos Dias',
  'Haitian Creole': 'Bonjou',
  Portuguese: 'Bom Dia',
  French: 'Bonjour',
  Japanese: 'Ohayo',
}

function App() {
  const [language, setLanguage] = useState('English')
  const [fontSize, setFontSize] = useState(40)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [history, setHistory] = useState([])

  const selectLanguage = (newLanguage) => {
    setLanguage(newLanguage)
    setHistory([newLanguage, ...history].slice(0, 5))
  }

  const increaseFontSize = () => {
    setFontSize(Math.min(fontSize + 4, 72))
  }

  const decreaseFontSize = () => {
    setFontSize(Math.max(fontSize - 4, 12))
  }

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode)
  }

  const clearHistory = () => {
    setHistory([])
  }

  return (
    <main className={isDarkMode ? 'app dark' : 'app light'}>
      <ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <SizeButtons
        increaseFontSize={increaseFontSize}
        decreaseFontSize={decreaseFontSize}
      />
      <GreetingDisplay greeting={greetings[language]} fontSize={fontSize} />
      <LanguageButtons
        languages={Object.keys(greetings)}
        language={language}
        selectLanguage={selectLanguage}
      />
      <ClickHistory history={history} clearHistory={clearHistory} />
    </main>
  )
}

export default App
