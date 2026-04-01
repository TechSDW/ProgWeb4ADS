export class Filme {
    titulo;
    ano_lancamento;
    genero;
    duracao;
    avaliacao;
    constructor(titulo, ano_lancamento, genero, duracao, avaliacao) {
        this.titulo = titulo;
        this.ano_lancamento = ano_lancamento;
        this.genero = genero;
        this.duracao = duracao;
        this.avaliacao = avaliacao;
    }
    getInfo() {
        return `
=========================================
Título: ${this.titulo}
Ano de Lançamento: ${this.ano_lancamento}
Gênero: ${this.genero}
Duração do Filme: ${this.duracao}
Avaliação: ${this.avaliacao}
=========================================
`;
    }
}
//# sourceMappingURL=filme.js.map