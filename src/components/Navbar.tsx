import { Link } from "react-router-dom"

export const Navbar = () => {
	return (
		<>
		<div className="d-flex justify-content-center align-items-center bg-dark p-3 mb-3 text-white">
			<ul className="nav">
				<li className="nav-item mx-3">
					<Link to="/login" className="nav-link text-white">Login</Link>
				</li>
				<li>
					<Link to="/DEBUG" className="nav-link text-white">DEBUG</Link>
				</li>
			</ul>
		</div>
		</>
	)
}
