import { Link } from "../Links"

export default function HomePage () {
    return (
      <>
      <h1>La Home</h1>
      <p>Esta es la pagina principal de mi proyecto</p>
      <Link to='/about'>Fuga al about</Link>
      </>
    )
  }