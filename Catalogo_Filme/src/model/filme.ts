export class Filme{
    readonly titulo: string;
    ano_lancamento: number;
    genero: string;
    duracao: number;
    avaliacao: number | undefined;

    public constructor(titulo: string, ano_lancamento: number, genero: string, duracao: number, avaliacao?: number){
        this.titulo = titulo;
        this.ano_lancamento = ano_lancamento;
        this.genero = genero;
        this.duracao = duracao;
        this.avaliacao = avaliacao;
    }

    public getInfo(): string {
        return `
=========================================
Título: ${this.titulo}
Ano de Lançamento: ${this.ano_lancamento}
Gênero: ${this.genero}
Duração do Filme: ${this.duracao}
Avaliação: ${this.avaliacao}
=========================================
`;}
}