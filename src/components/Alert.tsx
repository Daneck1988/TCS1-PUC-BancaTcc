import type { ReactNode } from "react";

type Color = "primary" | "secondary" | "success" | "danger" | "warning" | "info"
| "light" | "dark"

interface AlertProps{
	variant:   Color,
	children?: ReactNode
}

export const Alert = (
	{
		variant,
		children = ""
	}:AlertProps
) => {
	return (
		<div className={`alert alert-${variant}`} role="alert">
			{children}
		</div>
	)
}
