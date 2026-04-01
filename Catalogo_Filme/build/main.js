import * as readline from "readline";
import { CatalogoFilme } from "./service/CatalogoFilme.js";
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function perguntar(pergunta) {
    return new Promise((resolve) => {
        rl.question(pergunta, resolve);
    });
}
async function main() {
    let choice = 0;
    const catalogo = new CatalogoFilme();
    console.log("Olá, seja bem-vindo ao MovieCatalog!\n");
    console.log("Pressione botões de 0-5 para navegar pelo sistema");
    do {
        const resposta = await perguntar("0 - Finalizar sistema\n1 - Listar filmes\n2 - Adicionar filme\n3 - Filtrar filmes\n4 - Remover filme\n");
        choice = Number(resposta);
        switch (choice) {
            case 0:
                console.log("Obrigado por utilizar nosso programa!");
                break;
            case 1:
                console.log(catalogo.listarFilmes());
                break;
            case 2:
                const titulo = await perguntar("Digite o título do filme: ");
                const ano_lançamento = await perguntar("Digite o ano de lançamento do filme: ");
                const genero = await perguntar("Digite o gênero do filme: ");
                const duracao = await perguntar("Digite a duração do filme: ");
                const avaliacao = await perguntar("Digite a avaliação do filme: ");
                const erro = catalogo.validaCampos(titulo, ano_lançamento, genero, duracao, avaliacao);
                if (erro != null) {
                    console.log(erro);
                    break;
                }
                catalogo.adicionarFilme(titulo, Number(ano_lançamento), genero, Number(duracao), Number(avaliacao));
                break;
            case 3:
                const filtroTitulo = await perguntar("Digite um título para o filtro (opcional): ");
                const filtroGenero = await perguntar("Digite um gênero para o filtro (opcional): ");
                console.log(catalogo.filtrarFilmes(filtroTitulo, filtroGenero));
                break;
            case 4:
                const removerTitulo = await perguntar("Digite um título para remover: ");
                console.log(catalogo.removerFilme(removerTitulo));
                break;
            default:
                console.log("Você não digitou um número entre 0-4, tente novamente.");
        }
    } while (choice !== 0);
    rl.close();
}
main();
//# sourceMappingURL=main.js.map