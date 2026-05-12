import { ThemeProvider } from './context/ThemeContext'
import { Deck } from './presentation/Deck'

export default function App() {
  return (
    <ThemeProvider>
      <Deck />
    </ThemeProvider>
  )
}
