// 'use client';
import {
	Badge,
	Card,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeaderCell,
	TableRow,
	Title,
} from "@tremor/react";
import { useAppSelector } from "../hooks/store";
import { useUserActions } from "../hooks/useUserActions";
import { DeleteIcon, EditIcon } from "./Icons";

export function ListOfUsers() {
	const users = useAppSelector((state) => state.users);
	const { removeUser } = useUserActions();

	return (
		<Card>
			<Title>
				Usuarios
				<Badge style={{ marginLeft: "8px" }}>{users.length}</Badge>
			</Title>
			<Table className="mt-8">
				<TableHead>
					<TableRow className="border-b border-tremor-border dark:border-dark-tremor-border">
						<TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
							Id
						</TableHeaderCell>
						<TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
							Nombre
						</TableHeaderCell>
						<TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
							Email
						</TableHeaderCell>
						<TableHeaderCell className="text-tremor-content-strong dark:text-dark-tremor-content-strong">
							Acciones
						</TableHeaderCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{users.map((item) => (
						<TableRow key={item.id}>
							<TableCell className="font-medium text-tremor-content-strong dark:text-dark-tremor-content-strong">
								{item.id}
							</TableCell>
							<TableCell style={{ display: "flex", alignItems: "center" }}>
								<img
									style={{
										width: "32px",
										height: "32px",
										borderRadius: "50%",
										marginRight: "8px",
									}}
									src={`https://unavatar.io/github/${item.github}`}
									alt={item.name}
								/>
								{item.name}
							</TableCell>
							<TableCell>{item.email}</TableCell>
							<TableCell>
								<button type="button">
									<EditIcon />
								</button>
								<button onClick={() => removeUser(item.id)} type="button">
									<DeleteIcon />
								</button>
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</Card>
	);
}
