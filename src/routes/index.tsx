import { Route, Routes } from "react-router-dom";
import { Login } from "../pages/Login";
import {DBG} from "../pages/DBG"

export const AppRouters = () => {
	return(
		<>
		<Routes>
			<Route path="/login" element={<Login />}/>
			<Route path="/DEBUG" element={<DBG />}/>
		</Routes>
		</>
	)
}
