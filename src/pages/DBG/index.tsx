import { Table } from "../../components/Table"

export const DBG = () =>{
	return(
		<div className="container">
			<div className="row">
					<Table columns={["Nome", "Idade"]} data={[["Danilo","21"],["Allann","23"]]}></Table>
			</div>
		</div>
	)
}
