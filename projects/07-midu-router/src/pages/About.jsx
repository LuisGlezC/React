import { Link } from "../Links"

const i18n = {
  es: {
    title: 'Sobre nosotros',
    button: 'Fuga a la Home',
    description: 'Esta es la pagina about, practicando como crear router con React'
  },
  en: {
    title: 'About us',
    button: 'Go to Home',
    description: 'Puro Inglissh alv compa!!'
  }
}

const useI18n = (lang) => {
  return i18n[lang] || i18n.en
}

export default function AboutPage ({ routeParams }) {
  const i18n = useI18n(routeParams.lang ?? 'es')

  return (
    <>
      <h1>{i18n.title}</h1>
      <img src='https://pbs.twimg.com/media/EIEz8edW4AEKNuJ?format=jpg&name=small' />
      <p>{i18n.description}</p>
      <Link to='/'>{i18n.button}</Link>
    </>
  )
}