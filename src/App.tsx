
import { Routes, Route } from 'react-router-dom'
import { Container} from '@mui/material'

import Home from './pages/Home'
import Home1 from './pages/Home1'
import AddEditTask from './pages/AddEditTask'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  return (
    <>
      <Header />
      <Container sx={{ mt: 4, minHeight: `500px` }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home1 />} />
          <Route path="/add" element={<AddEditTask />} />
          <Route path="/edit/:id" element={<AddEditTask />} />
        </Routes>
      </Container>
      <Footer />
    </>
  )
}
