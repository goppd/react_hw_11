import { NavLink } from 'react-router-dom'
import styles from './styles.module.css'

function Nav() {
  return (
    <nav className={styles.nav}>
      <li>
        <NavLink to="/">Home</NavLink>
      </li>
      <li>
        <NavLink to="/posts">Posts</NavLink>
      </li>
    </nav>
  )
}

export default Nav
