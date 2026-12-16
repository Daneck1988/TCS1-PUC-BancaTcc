import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement>{
	label:           string,
	name:            string,
	value?:          string,
	onChange?: () => void,
	placeholder?:    string,
	error?:          string
};

export const Select = (
	{
		label,
		name,
		value,
		onChange = () => {},
		placeholder,
		error,
		...props
	}: SelectProps
) => {
	return (
		<>
		</>
	)
}
