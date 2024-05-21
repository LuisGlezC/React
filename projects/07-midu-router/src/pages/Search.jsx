import { useEffect } from "react"

function useQueryParams () {
	const search = window.location.search
	const params = new URLSearchParams(search)
	return Object.fromEntries(params.entries())
}

export function SearchPage ({ routeParams }) {
	const { limit } = useQueryParams()

	console.log(limit)
	
	useEffect(() => {
		document.title = `Buscar: ${routeParams.query}`
	}, [])

	return (
		<h1>El buscador -{">"} {routeParams.query}</h1>
	)
}