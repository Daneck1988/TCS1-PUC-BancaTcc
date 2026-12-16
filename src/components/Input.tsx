import type { InputHTMLAttributes } from "react"

type FormTypes = "text" | "number" | "password" | "email"

interface InputProps extends InputHTMLAttributes<HTMLInputElement>{
	label:           string,
	type:            FormTypes,
	name:            string,
	value?:          string | number,
	onChange?: () => void,
	placeholder?:    string,
	error?:          string
};

export const Input = (
	{
		label,
		type,
		name,
		value = "",
		onChange = () => {},
		placeholder = "",
		error = "",
		...props
	}: InputProps
) =>{
	let id = name.toUpperCase();
	// error unused for now
	return(
		<>
		<label
			htmlFor={id}
			className="form-label">
			{label}
		</label>
		<input
			type={type}
			name={name}
			id={id}
			value={value}
			placeholder={placeholder}
			onChange={onChange}
			className=".form-control" // check .invalid_feedback
			{...props}>
		</input>
		</>
	)
}
