import "./Header.css"
import { Outlet, Link } from "react-router-dom"

export default function Header() {
  return (
    <>
      <header className='header-section'>
        <Link to="/" className='header-left-section'>
          Duke Navigator
        </Link>

        <div className='header-right-section'>
          <Link to="/" className='header-link'>
            Home
          </Link>

          <Link to="/create" className='header-link'>
            Create Post
          </Link>
        </div>
        
      </header>

      <Outlet />
    </>
  )
}