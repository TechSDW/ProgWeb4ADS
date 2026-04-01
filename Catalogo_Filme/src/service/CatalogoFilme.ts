import { Filme } from "../model/filme.js";

export class CatalogoFilme{
    private listaFilmes: Filme[] = [];

    public listarFilmes(): string {
        if (this.listaFilmes?.length === 0){
            return "Nenhum filme foi cadastrado\n";
        }

        let retorno: string = "";
        this.listaFilmes.forEach(filme => {
            retorno += `${filme.getInfo()}\n`;
        });

        return retorno;
    }

    public adicionarFilme(titulo: string, ano_lançamento: number, genero: string, duraçao: number, avaliaçao?: number): string{
        if (this.estaCatalogado(titulo)){
            return "Filme já cadastrado!\n";
        }
        
        const novo_filme: Filme = new Filme(titulo, ano_lançamento, genero, duraçao, avaliaçao);
        this.listaFilmes.push(novo_filme);
        return "Filme catalogado com sucesso!\n";
    }

    public validaCampos(titulo: string, ano_lançamento: string, genero: string, duraçao: string, avaliaçao?: string): string | null{
        if (!titulo.trim()){
             return "O título não deve estar vazio\n";
        }
        if (isNaN(Number(ano_lançamento))){
            return "Ano de lançamento inválido\n";
        }
        if (!genero.trim()){
            return "O gênero não deve estar vazio\n";
        }
        if (isNaN(Number(duraçao))){
            return "Duração inválida\n";
        }
        if(isNaN(Number(avaliaçao))){
            return "Avaliação inválida\n";
        }

        return null;
    }

    public filtrarFilmes(titulo?: string, genero?: string): string {
        let filmesFiltrados = this.listaFilmes;

        if (titulo?.trim()) {
            filmesFiltrados = filmesFiltrados.filter(
                filme => filme.titulo.toLowerCase().includes(titulo.toLowerCase())
            );
        }

        if (genero?.trim()) {
            filmesFiltrados = filmesFiltrados.filter(
                filme => filme.genero.toLowerCase().includes(genero.toLowerCase())
            );
        }

        if (filmesFiltrados.length === 0) {
            return "Nenhum filme encontrado.\n";
        }

        return filmesFiltrados.map(f => f.getInfo()).join("\n");
    }

    public removerFilme(titulo: string): string{
        if (!this.estaCatalogado(titulo)){
            return "\nNenhum filme foi encontrado com este título\n";
        }

        let index: number = this.listaFilmes.findIndex(filme => filme.titulo.toLowerCase() == titulo.toLowerCase())
        this.listaFilmes.splice(index, 1);
        return "Filme removido com sucesso!\n";
    }

    public estaCatalogado(titulo: string): boolean{
        return this.listaFilmes.some(filme => filme.titulo.toLowerCase() == titulo.toLowerCase());
    }
}