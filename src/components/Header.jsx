import "./Header.css"
import { Outlet, Link } from "react-router-dom"

export default function Header() {
  return (
    <>
      <header className='header-section'>
        <Link className='header-left-section'>
          Duke Navigator
        </Link>

        <div className='header-right-section'>
          <Link className='header-link'>
            Home
          </Link>

          <Link className='header-link'>
            Create new post
          </Link>
        </div>
        
      </header>

      <Outlet />
    </>
  )
}