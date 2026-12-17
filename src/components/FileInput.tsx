import type { InputHTMLAttributes } from "react"

interface FileInputProps extends InputHTMLAttributes<HTMLInputElement>{
	label:           string,
	accept:          string,
	name:            string,
	error?:          string
};

export const FileInput = (
	{
		label,
		accept,
		name,
		error = "",
		...props
	}: FileInputProps
) => {
	let id = name.toUpperCase();
	return(
		<>
		<label
			htmlFor={id}
			className="form-label">
			{label}
		</label>
		<input
			type="file"
			id={id}
			name={name}
			className={`form-control[type=file] ${error ? 'is-invalid' : ''}`}
			{...props}>
		</input>
		</>
	)
}
