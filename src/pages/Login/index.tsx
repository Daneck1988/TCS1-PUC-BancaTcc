import { Input } from "../../components/Input"
import { Button } from "../../components/Button"

export const Login = () => {
	return (
		<div className="container">
			<div className="row">
				<div className="col">
					<p>Informações legais</p>
				</div>
				<div className="col">
					<form>
						<legend>Faça seu login</legend>
						<Input type="email" label="E-mail" name="E-mail" placeholder="Digite seu e-mail"/>
						<Input type="password" label="Senha" name="Password" placeholder="Digite sua senha"/>
						<Button type="submit" label="Login"/>
					</form>
				</div>
			</div>
		</div>
	)
}
