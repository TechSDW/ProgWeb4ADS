import { Filme } from "../model/filme.js";
export class CatalogoFilme {
    listaFilmes = [];
    listarFilmes() {
        if (this.listaFilmes?.length === 0) {
            return "Nenhum filme foi cadastrado\n";
        }
        let retorno = "";
        this.listaFilmes.forEach(filme => {
            retorno += `${filme.getInfo()}\n`;
        });
        return retorno;
    }
    adicionarFilme(titulo, ano_lançamento, genero, duraçao, avaliaçao) {
        if (this.estaCatalogado(titulo)) {
            return "Filme já cadastrado!\n";
        }
        const novo_filme = new Filme(titulo, ano_lançamento, genero, duraçao, avaliaçao);
        this.listaFilmes.push(novo_filme);
        return "Filme catalogado com sucesso!\n";
    }
    validaCampos(titulo, ano_lançamento, genero, duraçao, avaliaçao) {
        if (!titulo.trim()) {
            return "O título não deve estar vazio\n";
        }
        if (isNaN(Number(ano_lançamento))) {
            return "Ano de lançamento inválido\n";
        }
        if (!genero.trim()) {
            return "O gênero não deve estar vazio\n";
        }
        if (isNaN(Number(duraçao))) {
            return "Duração inválida\n";
        }
        if (isNaN(Number(avaliaçao))) {
            return "Avaliação inválida\n";
        }
        return null;
    }
    filtrarFilmes(titulo, genero) {
        let filmesFiltrados = this.listaFilmes;
        if (titulo?.trim()) {
            filmesFiltrados = filmesFiltrados.filter(filme => filme.titulo.toLowerCase().includes(titulo.toLowerCase()));
        }
        if (genero?.trim()) {
            filmesFiltrados = filmesFiltrados.filter(filme => filme.genero.toLowerCase().includes(genero.toLowerCase()));
        }
        if (filmesFiltrados.length === 0) {
            return "Nenhum filme encontrado.\n";
        }
        return filmesFiltrados.map(f => f.getInfo()).join("\n");
    }
    removerFilme(titulo) {
        if (!this.estaCatalogado(titulo)) {
            return "\nNenhum filme foi encontrado com este título\n";
        }
        let index = this.listaFilmes.findIndex(filme => filme.titulo.toLowerCase() == titulo.toLowerCase());
        this.listaFilmes.splice(index, 1);
        return "\nFilme removido com sucesso!\n";
    }
    estaCatalogado(titulo) {
        return this.listaFilmes.some(filme => filme.titulo.toLowerCase() == titulo.toLowerCase());
    }
}
//# sourceMappingURL=CatalogoFilme.js.map