import { readFile, writeFile } from "node:fs/promises";
export class BoxService {
    caminhoArquivo = "./pc_box.json";
    async carregar() {
        try {
            const dados = await readFile(this.caminhoArquivo, "utf-8");
            return JSON.parse(dados);
        }
        catch {
            return [];
        }
    }
    async salvar(pokemons) {
        await writeFile(this.caminhoArquivo, JSON.stringify(pokemons, null, 2));
    }
}
//# sourceMappingURL=BoxService.js.map