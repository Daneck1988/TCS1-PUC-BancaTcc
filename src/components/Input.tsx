import type { InputHTMLAttributes } from "react"

type FormTypes = "text" | "number" | "password" | "email"

interface InputProps extends InputHTMLAttributes<HTMLInputElement>{
	label:           string,
	type:            FormTypes,
	name:            string,
	value?:          string | number,
	placeholder?:    string,
	error?:          string
};

export const Input = (
	{
		label,
		type,
		name,
		value,
		placeholder = "",
		error,
		...props
	}: InputProps
) =>{
	let id = name.toUpperCase();
	return(
		<div className="mb-3">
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
				className={`form-control ${error ? 'is-invalid' : ''}`} // check .invalid_feedback
				{...props}>
			</input>
			{error && <div className="invalid-feedback d-block mb-2">{error}</div>}
		</div>
	)
}
