

export interface Professor{
	id:                 number,
	usuarioId:          number
	siape:              string,
	titulacao:          "ESPECIALISTA" | "MESTRE" | "DOUTOR",
	areaAtuacao:        string,
	externo:            boolean,
	instituicaoOrigem:  string
}
