import type { ReactNode } from "react";
import { Button } from "./Button";

interface ModalProps{
	title:     string,
	show?:     boolean
	onClose?:  () => void,
	children?: ReactNode
}

export const Modal = (
	{
		title,
		show = true,
		onClose,
		children = ""
	}:ModalProps
) => {
	return (
		<div className={`modal${show ? "" : " hidden"}`} tabIndex={-1}>
			<div className="modal-dialog">
				<div className="modal-content">
					<div className="modal-header">
						<h5 className="modal-title">{title}</h5>
						<button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
					</div>
					<div className="modal-body">
						{children}
					</div>
					<div className="modal-footer">
						<Button label="fechar" onClick={onClose}></Button>
					</div>
				</div>
			</div>
		</div>
	)
}
