

interface ButtonProps{
	//children?:   HTMLElement
	label?:      string
	//iconPath?:   string
	background?: "solid" | "outline" //Bootstrap6:| "subtle" | "text" | "link"
	color?:      "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "light" | "dark"
	type?:       "button" | "submit" | "reset"
	size?:       "lg" | "sm" | ""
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
	let classes: string = "btn"
	classes += ` btn-${background == "solid" ? "" : background + "-"}${color}`
	if(size != "") classes += ` btn-${size}`
	//if(isIcon) classes += " btn-icon"

	return(
		<>
			<button
				type={type}
				className={classes}
				onClick={onClick}
				disabled={isDisabled}
			>{label}</button>
		</>
	);
};
