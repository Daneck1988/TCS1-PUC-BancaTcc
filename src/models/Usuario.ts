

export interface Usuario{
	id:         number
	nome:       string
	email:      string
	senha_hash: string
	perfil:     string
	ativo:      boolean
	criado_em:  Date
};
