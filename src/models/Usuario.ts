

export interface Usuario{
	id:         number
	nome:       string
	email:      string
	senha_hash: string
	perfil:     "ALUNO" | "PROFESSOR" | "COORDENADOR"
	ativo:      boolean
	criado_em:  Date
};
