import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Color = "primary" | "secondary" | "success" | "danger" | "warning" | "info"
| "light" | "dark"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement>{
	children?:   ReactNode,
	label?:      string,
	type?:       "button" | "submit",
	background?: "solid" | "outline",
	color?:      Color,
	size?:       "lg" | "sm" | "",
	isDisabled?: boolean
};

export const Button = (
	{
		children = "",
		label = "",
		type = "button",
		background = "solid",
		color = "primary",
		size = "",
		isDisabled = false,
		...props
	} : ButtonProps
) => {
	let classes: string = "btn"
	classes += ` btn-${background == "solid" ? "" : background + "-"}${color}`
	if(size != "") classes += ` btn-${size}`

	return(
		<>
			<button
				type={type}
				className={classes}
				disabled={isDisabled}
				{...props}
			>{label}{children}</button>
		</>
	);
};
