/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { SortBy, type User } from './types.d'
import { UsersLists } from './components/UserList'

function App() {
  const [users, setUsers] = useState<User[]>([])
  const [showColors, setShowColors] = useState(false)
  const [sorting, setSorting] = useState<SortBy>(SortBy.NONE)
  const [filterCountry, setFilterCountry] = useState<string|null>(null)

  const originalUsers = useRef<User[]>([])

  const toggleColors = () => {
    setShowColors(!showColors)
  }

  const toggleSortByCountry = () => {
    const newSortingValue =  sorting === SortBy.NONE ? SortBy.COUNTRY : SortBy.NONE
    setSorting(newSortingValue)
  }

  const handleDelete = (email: string) => {
    const filteredUsers = users.filter((user) => user.email !== email)
    setUsers(filteredUsers)
  }

  const handleChangeSort = (sort: SortBy) => {
    setSorting(sort)
  }

  const resetState = () => {
    setUsers(originalUsers.current)
  }

  useEffect(() => {
    fetch("https://randomuser.me/api/?results=200")
    .then((res) => res.json())
    .then((res) => {
      setUsers(res.results)
      originalUsers.current = res.results
    }) 
    .catch(err => {
      console.error(err)
    })
  }, [])

  const filteredUsers = useMemo(() => {
    console.log('filter')
    return typeof filterCountry === 'string' && filterCountry.length > 0
      ? users.filter((user) => {
        return user.location.country.toLowerCase().includes(filterCountry.toLowerCase())
      })
      : users
  }, [users, filterCountry])

  // const sortedUsers = sortByCountry 
  // ? filteredUsers.toSorted((a, b) => {
  //   return a.location.country.localeCompare(b.location.country)
  // })
  // : filteredUsers

  const sortedUsers = useMemo(() => {
    console.log('sort')
    return sorting === SortBy.COUNTRY
      ? filteredUsers.toSorted(
        (a, b) => a.location.country.localeCompare(b.location.country)
      )
      : sorting === SortBy.NAME
        ? filteredUsers.toSorted(
          (a, b) => a.name.first.localeCompare(b.name.first)
        )
        : sorting === SortBy.LAST
          ? filteredUsers.toSorted(
            (a, b) => a.name.last.localeCompare(b.name.last)
          )
          : filteredUsers
  }, [filteredUsers, sorting])

  return (
    <div>
      <h1>Prueba tecnica</h1>
      <header>
        <button onClick={toggleColors}>
          Colorear filas
        </button>
        <button onClick={toggleSortByCountry}>
          Ordernar por país
        </button>
        <button onClick={resetState}>
          Resetear estado
        </button>
        <input type='text' onChange={(e) => setFilterCountry(e.target.value)} placeholder='Filtrar por país'/>
      </header>
      <main>
        <UsersLists users={sortedUsers} showColors={showColors} deleteUser={handleDelete} changeSorting={handleChangeSort} />
      </main>
    </div>
  )
}

export default App
