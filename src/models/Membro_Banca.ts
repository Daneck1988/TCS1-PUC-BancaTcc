

export interface MembroBanca{
	id:             number,
	bancaId:        number,
	professorId:    number,
	papel:          "PRESIDENTE" | "AVALIADOR" | "SUPLENTE",
	statusConvite:  "PENDENTE" | "ACEITO" | "RECUSADO",
	respondidoEm:   Date
}
