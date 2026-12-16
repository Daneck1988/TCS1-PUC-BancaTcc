import type { TextareaHTMLAttributes } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>{
	label:           string,
	name:            string,
	value?:          string,
	onChange?: () => void,
	error?:          string
};

export const TextArea = (
	{
		label,
		name,
		value,
		onChange = () => {},
		error,
		...props
	}: TextAreaProps
) => {
	return (
		<>
		</>
	)
}
