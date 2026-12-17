import type { ReactNode } from "react"

type BadgeVariants = "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark"

interface BadgeProps{
	children?:   ReactNode,
	variant?:    BadgeVariants,
	isRounded?:   boolean
}

export const Badge = (
	{
		children = "",
		variant = "primary",
		isRounded = false
	}: BadgeProps
) => {
	return (
		<>
		<span
			className={`badge text-bg-${variant}${isRounded ? " rounded-pill" : ""}`}>
				{children}
		</span>
		</>
	)
}
