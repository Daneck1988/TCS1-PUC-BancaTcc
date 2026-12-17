

export interface ArquivoTcc{
	id:              number,
	tccId:           number,
	enviadoPor:      number,
	tipo:            "PRE_BANCA" | "VERSAO_CORRIGIDA" | "VERSAO_FINAL",
	versao:          number,
	nome_original:   string,
	caminho_storage: string,
	mime_type:       string, // esperado: application/pdf
	tamanho_bytes:   number,
	hash_sha256:     string,
	enviado_em:      Date,
	status:          "PENDENTE" | "APROVADO_ORIENTADOR" | "REJEITADO" | "PUBLICADO",
	observacao:      string
}
