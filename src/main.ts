import { TerminalController } from "./controllers/TerminalController.js";
import { BoxService } from "./services/BoxService.js";
import { PokeApiService } from "./services/PokeApiService.js";

async function main() {
  const pokeApiService = new PokeApiService();
  const boxService = new BoxService();
  const controller = new TerminalController(boxService);

  const pikachu =
    await pokeApiService.buscarPokemon("pikachu");

  if (pikachu) {
    await controller.adicionar(pikachu);
  }

  const charmander =
    await pokeApiService.buscarPokemon("charmander");

  if (charmander) {
    await controller.adicionar(charmander);
  }

  const duplicado =
    await pokeApiService.buscarPokemon("pikachu");

  if (duplicado) {
    await controller.adicionar(duplicado);
  }

  await pokeApiService.buscarPokemon(
    "pokemon-inexistente"
  );

  await controller.listar();

  await controller.remover(25);

  await controller.listar();
}

main();