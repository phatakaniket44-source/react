
import { Link } from 'react-router-dom'
import logo from '../../assets/img.avif'
import './Navbar.css'

const Navbar = () => {
  return (
    <>
        <nav className='navbar'>
            <div className="logo">
                <img src={logo} alt="Logo" />
            </div>
            <div>
                <h1>Shambhu</h1>
            </div>
            <div className="navsections">
                <ul>
                    <li>
                        <Link to='/'>
                            Home
                        </Link>
                    </li>
                    <li>
                         <Link to='/about'>
                            about
                        </Link>

                    </li>
                    <li>
                        <Link to='/Service'>
                            Services
                        </Link>
                        
                    </li>
                    <li>
                             <Link to='/contact'>
                            contact
                        </Link>
                    </li>
                </ul>
            </div>

        </nav>

    
    </>
  )
}

export default Navbar
