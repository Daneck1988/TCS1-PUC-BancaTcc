

export interface Tcc{
	id:              number,
	alunoId:         number,
	orientadorId:    number,
	coorientadorId?: number,
	periodoId:       number,
	titulo:          string,
	resumo:          string,
	palavrasChave:   string,
	status:          "EM_ANDAMENTO" | "APTO_BANCA" | "AGENDADO" | "APROVADO" | "APROVADO_COM_RESSALVAS" | "REPROVADO" | "CONCLUIDO",
	criadoEm:        Date
}
