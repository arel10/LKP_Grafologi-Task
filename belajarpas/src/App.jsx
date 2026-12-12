import { Navigate, Route, Routes } from 'react-router'
import Landing from './pages/Landing.jsx'
import Quiz from './pages/Quiz.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/kuis" element={<Quiz />} />
      <Route path="/quiz" element={<Navigate to="/kuis" replace />} />
    </Routes>
  )
}
