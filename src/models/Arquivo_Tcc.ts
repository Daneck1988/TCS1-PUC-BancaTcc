

export interface ArquivoTcc{
	id:              number,
	tccId:           number,
	enviadoPor:      number,
	tipo:            "PRE_BANCA" | "VERSAO_CORRIGIDA" | "VERSAO_FINAL",
	versao:          number,
	nomeOriginal:    string,
	caminhoStorage:  string,
	mimeType:        string, // esperado: application/pdf
	tamanhoBytes:    number,
	hashSha256:      string,
	enviadoEm:       Date,
	status:          "PENDENTE" | "APROVADO_ORIENTADOR" | "REJEITADO" | "PUBLICADO",
	observacao:      string
}
