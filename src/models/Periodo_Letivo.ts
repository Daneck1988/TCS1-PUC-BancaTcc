

export interface PeriodoLetivo{
	id:                       number,
	descricao:                string,
	inicio_agendamento:       Date,
	fim_agendamento:          Date,
	prazo_envio_pre_banca:    Date,
	prazo_envio_versao_final: Date
}
