import type { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>{
	label:           string,
	name:            string,
	rows:            number,
	value?:          string
};

export const TextArea = (
	{
		label,
		name,
		rows,
		value = "",
		...props
	}: TextAreaProps
) => {
	let id = name.toUpperCase();
	return(
		<>
		<label
			htmlFor={id}
			className="form-label">
			{label}
		</label>
		<textarea
			id={id}
			name={name}
			value={value}
			rows={rows}
			className="form-control"
			{...props}>
		</textarea>
		</>
	)
}
