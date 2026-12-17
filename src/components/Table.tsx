import type { TableHTMLAttributes, ReactNode } from "react";

interface TableProps extends TableHTMLAttributes<HTMLTableElement>{
	columns:        string[],
	data:           string[][],
	renderActions?: (index:number) => ReactNode
}

export const Table = (
	{
		columns,
		data,
		renderActions,
		...props
	}:TableProps
) => {
	data.forEach(row => {
		if(row.length != columns.length) return (<p>Tabela com tamanhos discrepantes!</p>);
	})
	return (
		<table className="table" {...props}>
			<tbody>
				<tr>
					{columns.map(header => (<th>{header}</th>))}
				</tr>
				{data.map((row, i) => (
					<tr>
						{renderActions && (<td>{renderActions(i)}</td>)}
						{row.map(value => (
							<td>
								{value}
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	)
}
