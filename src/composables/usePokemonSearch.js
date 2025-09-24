import { ref } from 'vue';

export function usePokemonSearch() {
  const query = ref(null);
  const loading = ref(null);
  const error = ref(null);
  const pokemon = ref(null);

  async function fetchPokemon(name) {
    const n = name.trim().toLowerCase();
    if (!n) {
      pokemon.value = null;
      error.value = null;
      return;
    }

    loading.value = true;

    try {
      const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${n}`);
      if (!res.ok) {
        if (res.status === 404) {
          pokemon.value = null;
          error.value = 'Pokemon no encontrado';
          return;
        }
        throw new Error('HTTP' + res.status);
      }

      const data = await res.json();

      // fetch species to get flavor text (spanish if available)
      let flavor = '';
      let genus = '';
      try {
        const spRes = await fetch(data.species.url);
        if (spRes.ok) {
          const sp = await spRes.json();
          // flavor text in Spanish preferred
          const flavorEntry = sp.flavor_text_entries.find(
            (f) => f.language.name === 'es'
          );
          const englishFlavor = sp.flavor_text_entries.find(
            (f) => f.language.name === 'en'
          );
          flavor =
            (flavorEntry && flavorEntry.flavor_text) ||
            (englishFlavor && englishFlavor.flavor_text) ||
            '';

          const genusEntry =
            sp.genera.find((g) => g.language.name === 'es') ||
            sp.genera.find((g) => g.language.name === 'en');
          genus = genusEntry ? genusEntry.genus : '';
        }
      } catch (e) {
        console.warn('species fetch failed', e);
      }

      const image =
        data?.sprites?.other?.['official-artwork']?.front_default ||
        data?.sprites?.front_default ||
        '';

      const types = (data.types || []).map((t) => t.type.name);
      const abilities = (data.abilities || []).map((a) => ({
        name: a.ability.name,
        hidden: a.is_hidden,
      }));
      const stats = (data.stats || []).map((s) => ({
        name: s.stat.name,
        value: s.base_stat,
      }));
      const moves = (data.moves || []).slice(0, 8).map((m) => m.move.name);

      pokemon.value = {
        name: data.name,
        id: data.id,
        weight: data.weight,
        height: data.height,
        image,
        types,
        abilities,
        stats,
        moves,
        flavor_text: flavor.replace(/\n|\f/g, ' '),
        genus,
        raw: data,
      };
    } catch (e) {
      console.log(e);
      error.value = 'Tuvimos problemas con la consulta';
    } finally {
      loading.value = false;
    }
  }

  function onSearch() {
    fetchPokemon(query.value);
  }

  return { query, loading, error, pokemon, onSearch };
}
