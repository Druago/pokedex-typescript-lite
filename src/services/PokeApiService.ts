import type {
  PokemonApiResponse,
  PokemonResumo,
} from "../models/Pokemon.js";

export class PokeApiService {
  async buscarPokemon(
    nomeOuId: string
  ): Promise<PokemonResumo | null> {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${nomeOuId.toLowerCase()}`
      );

      if (!response.ok) {
        console.log(
          `[ERRO] Pokémon não encontrado: ${nomeOuId}`
        );
        return null;
      }

      const dados =
        (await response.json()) as PokemonApiResponse;

      const pokemon: PokemonResumo = {
        id: dados.id,
        nome: dados.name,
        tipos: dados.types.map(
          (tipo) => tipo.type.name
        ),
        altura: dados.height,
        peso: dados.weight,
      };

      console.log(
        `[OK] Pokémon encontrado: ${pokemon.nome}`
      );

      return pokemon;
    } catch (error) {
      console.log(
        "[ERRO] Não foi possível buscar o Pokémon."
      );
      return null;
    }
  }
}