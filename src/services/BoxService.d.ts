import type { PokemonResumo } from "../models/Pokemon.js";
export declare class BoxService {
    private readonly caminhoArquivo;
    carregar(): Promise<PokemonResumo[]>;
    salvar(pokemons: PokemonResumo[]): Promise<void>;
}
//# sourceMappingURL=BoxService.d.ts.map