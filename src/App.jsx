//import React from 'react'

import { Routes, Route} from 'react-router-dom'
import Layout from './layouts/Layout'
import Inicio from './pages/Inicio'
import Libros from './pages/Libros'
import Autores from './pages/Autores'
import Prestamos from './pages/Prestamos'

const App = () => {
  return (
    <div>
      <Routes>

        <Route path="/" element={<Layout/>}>
          <Route index element={<Inicio/>} />
          <Route path="libros" element={<Libros/>} />
          <Route path="autores" element={<Autores/>} />
          <Route path="prestamos" element={<Prestamos/>} />
        </Route>
        
      </Routes>

    </div>
  )
}

export default App