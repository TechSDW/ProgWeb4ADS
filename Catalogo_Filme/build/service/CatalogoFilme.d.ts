export declare class CatalogoFilme {
    private listaFilmes;
    listarFilmes(): string;
    adicionarFilme(titulo: string, ano_lançamento: number, genero: string, duraçao: number, avaliaçao?: number): string;
    validaCampos(titulo: string, ano_lançamento: string, genero: string, duraçao: string, avaliaçao?: string): string | null;
    filtrarFilmes(titulo?: string, genero?: string): string;
    removerFilme(titulo: string): string;
    estaCatalogado(titulo: string): boolean;
}
//# sourceMappingURL=CatalogoFilme.d.ts.map