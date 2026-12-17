

export interface Banca{
	id:                number,
	tccId:             number,
	salaId:            number | null,
	arquivoAvaliadoId: number,
	data_hora_inicio:  Date,
	duracao_minutos:   number,
	modalidade:        "PRESENCIAL" | "REMOTA" | "HIBRIDA",
	link_remoto:       string,
	status:            "SOLICITADA" | "CONFIRMADA" | "REALIZADA" | "CANCELADA" | "REAGENDADA",
	nota_final:        number,
	resultado:         "APROVADO" | "APROVADO_COM_RESSALVAS" | "REPROVADO",
	prazo_correcoes:   Date,
	criado_em:         Date
}

export type NovaBanca = Omit<Banca, "id" | "nota_final" | "resultado">
