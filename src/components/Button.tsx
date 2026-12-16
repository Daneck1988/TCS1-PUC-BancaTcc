

interface ButtonProps{
	//children?:   HTMLElement
	label?:      string
	//iconPath?:   string
	background?: "solid" | "outline" | "subtle" | "text" | "link"
	color?:      "primary" | "accent" | "success" | "danger" | "warning" | "info" | "inverse" | "secondary"
	type?:       "button" | "submit" | "reset"
	size?:       "lg" | "sm" | "xs" | ""
	//isIcon?:     boolean
	isDisabled?: boolean
	onClick?:    () => void
};

export const Button = (
	{
		//children = 
		label = "",
		//iconPath = "",
		background = "solid",
		color = "primary",
		type = "button",
		size = "",
		//isIcon = false,
		isDisabled = false,
		onClick = () => {}
	} : ButtonProps
) => {
	let classes: string = `theme-${color}`
	classes += ` btn-${background}`
	if(background == "link") classes += " btn"
	if(size != "") classes += ` btn-${size}`
	//if(isIcon) classes += " btn-icon"

	return(
		<>
		<div className="d-grid">
			<button
				type={type}
				className={classes}
				onClick={onClick}
				disabled={isDisabled}
			>{label}</button>
		</div>
		</>
	);
};
