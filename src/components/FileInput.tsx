import type { InputHTMLAttributes } from "react"

interface FileInputProps extends InputHTMLAttributes<HTMLInputElement>{
	label:           string,
	accept:          string,
	name:            string,
	onChange?: () => void,
	error?:          string
};

export const FileInput = (
	{
		label,
		accept,
		name,
		onChange = () => {},
		error,
		...props
	}: FileInputProps
) => {
	return (
		<>
		</>
	)
}
