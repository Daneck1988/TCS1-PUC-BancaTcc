import type { SelectHTMLAttributes } from "react";

// [valor, label]
type SelectOption = [string, string]

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>{
	label:           string,
	name:            string,
	options:         SelectOption[],
};

export const Select = (
	{
		label,
		name,
		options,
		...props
	}: SelectProps
) => {
	let id = name.toUpperCase();
	return(
		<>
		<label
			htmlFor={id}
			className="form-label">
			{label}
		</label>
		<select
			name={name}
			id={id}
			className="form-select"
			{...props}>
				{options.map(option => (
					<option key={option[0]} value={option[0]}>{option[1]}</option>
				))}
		</select>
		</>
	)
}
