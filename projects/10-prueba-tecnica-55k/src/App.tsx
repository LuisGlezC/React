/* eslint-disable react/react-in-jsx-scope */
import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'
import { SortBy } from './types.d'
import { UsersLists } from './components/UserList'
import { useUsers } from './hooks/useUsers'


function App() {
  const { isLoading, isError, users, refetch, fetchNextPage, hasNextPage } = useUsers()
  // const users: User[] = data?.pages?.flatMap(page => page.users) ?? []

  // const [users, setUsers] = useState<User[]>([])
  const [showColors, setShowColors] = useState(false)
  const [sorting, setSorting] = useState<SortBy>(SortBy.NONE)
  const [filterCountry, setFilterCountry] = useState<string|null>(null)

  // const [loading, setLoading] = useState(false)
  // const [error, setError] = useState(false)
  // const [currentPage, setCurrentPage] = useState(1)

  // const originalUsers = useRef<User[]>([])

  const toggleColors = () => {
    setShowColors(!showColors)
  }

  const toggleSortByCountry = () => {
    const newSortingValue =  sorting === SortBy.NONE ? SortBy.COUNTRY : SortBy.NONE
    setSorting(newSortingValue)
  }

  const handleDelete = (email: string) => {
    // const filteredUsers = users.filter((user) => user.email !== email)
    // setUsers(filteredUsers)
  }

  const handleChangeSort = (sort: SortBy) => {
    setSorting(sort)
  }

  const resetState = async () => {
    await refetch()
    // setUsers(originalUsers.current)
  }

  // useEffect(() => {
  //   setLoading(true)
  //   setError(false)

  //   fetchUsers(currentPage)
  //   .then(users => {
  //     // throw new Error('d')
  //     setUsers(prevUsers => {
  //       const newUsers = prevUsers.concat(users)
  //       originalUsers.current = newUsers
  //       return newUsers
  //     })
  //   }) 
  //   .catch(err => {
  //     setError(err)
  //     console.error(err)
  //   })
  //   .finally(() => {
  //     setLoading(false)
  //   })
  // }, [currentPage])

  const filteredUsers = useMemo(() => {
    console.log('filter')
    return typeof filterCountry === 'string' && filterCountry.length > 0
      ? users.filter((user) => {
        return user.location.country.toLowerCase().includes(filterCountry.toLowerCase())
      })
      : users
  }, [users, filterCountry])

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
        {users.length > 0 &&
        <UsersLists users={sortedUsers} showColors={showColors} deleteUser={handleDelete} changeSorting={handleChangeSort} />
        }
        
        {isLoading && <p>Cargando...</p>}

        {isError && <p>Ha habido un isError</p>}

        {!isLoading && !isError && users.length === 0 && <p>No hay usuarios</p>}

        {!isLoading && !isError && hasNextPage === true &&
        <button onClick={ () => { void fetchNextPage() }}>Cargar más resultados</button>
        }

        {!isLoading && !isError && hasNextPage === false &&
        <p>No hay más resultados</p>
        }
      </main>
    </div>
  )
}

export default App
