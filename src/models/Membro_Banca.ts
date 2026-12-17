

export interface MembroBanca{
	id:             number,
	bancaId:        number,
	professorId:    number,
	papel:          "PRESIDENTE" | "AVALIADOR" | "SUPLENTE",
	status_convite: "PENDENTE" | "ACEITO" | "RECUSADO",
	respondido_em:  Date
}
