/* eslint-disable react/react-in-jsx-scope */
import { SortBy, type User } from '../types.d'

interface Props {
	users: User[],
	showColors: boolean,
	deleteUser: (email: string) => void,
	changeSorting: (sort: SortBy) => void
}

export function UsersLists ({ users, showColors, deleteUser, changeSorting }: Props) {
	return (
		<table width='100%'>
			<thead>
				<tr>
					<th>Foto</th>
					<th className='cursor' onClick={() => changeSorting(SortBy.NAME)}>Nombre</th>
					<th className='cursor' onClick={() => changeSorting(SortBy.LAST)}>Apellido</th>
					<th className='cursor' onClick={() => changeSorting(SortBy.COUNTRY)}>País</th>
					<th>Acciones</th>
				</tr>
			</thead>
			<tbody>
				{
					users.map((user) => {
						return(
							<tr key={user.email} className={showColors ? 'show-color' : ''} >
								<td><img src={user.picture.thumbnail} /></td>
								<td>
									{user.name.first}
								</td>
								<td>
									{user.name.last}
								</td>
								<td>
									{user.location.country}
								</td>
								<td>
									<button onClick={() => deleteUser(user.email)}>Eliminar</button>
								</td>
							</tr>
						)
					})
				}
			</tbody>
		</table>
	)
}