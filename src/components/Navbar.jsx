//import React from 'react'

import { NavLink} from 'react-router-dom'

const Navbar = () => {
  return ( 
    <nav className="nav">
        <ul>
            <li><NavLink to= "/">inicio</NavLink></li>
            <li><NavLink to= "/libros">libros</NavLink></li>
            <li><NavLink to= "/autores">autores</NavLink></li>
            <li><NavLink to= "/prestamos">prestamos</NavLink></li>
        </ul>
    </nav>
  )
}

export default Navbar