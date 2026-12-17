

export interface Notificacao{
	id:         number,
	usuarioId:  number,
	bancaId?:   number,
	tipo:       "CONVITE" | "AGENDAMENTO" | "LEMBRETE" | "ENVIO_ARQUIVO" | "RESULTADO",
	mensagem:   string,
	lida:       boolean,
	enviada_em: Date
}
