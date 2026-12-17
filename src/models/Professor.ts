

export interface Professor{
	id:                 number,
	usuarioId:          number
	siape:              string,
	titulacao:          "ESPECIALISTA" | "MESTRE" | "DOUTOR",
	area_atuacao:       string,
	externo:            boolean,
	instituicao_origem: string
}
