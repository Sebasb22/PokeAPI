import { ref, computed, watch } from 'vue';
import { defineStore } from 'pinia';

export const useTeamStore = defineStore('team', () => {
  const team = ref([]); // array of pokemon objects { id, name, image, ... }

  // initialize from localStorage if available
  try {
    const raw = localStorage.getItem('pokemon_team');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) team.value = parsed;
    }
  } catch (e) {
    // ignore parse errors
    console.warn('Failed to load team from localStorage', e);
  }

  const size = computed(() => team.value.length);

  function hasPokemon(id) {
    return team.value.some((p) => p.id === id);
  }

  function addToTeam(pokemon) {
    if (!pokemon || !pokemon.id) return { ok: false, reason: 'invalid' };
    if (hasPokemon(pokemon.id)) return { ok: false, reason: 'duplicate' };
    if (team.value.length >= 6) return { ok: false, reason: 'full' };
    team.value.push(pokemon);
    return { ok: true };
  }

  function removeFromTeam(id) {
    const idx = team.value.findIndex((p) => p.id === id);
    if (idx === -1) return { ok: false };
    team.value.splice(idx, 1);
    return { ok: true };
  }

  function clearTeam() {
    team.value = [];
  }

  // persist changes to localStorage
  watch(
    team,
    (val) => {
      try {
        localStorage.setItem('pokemon_team', JSON.stringify(val));
      } catch (e) {
        console.warn('Failed to persist team', e);
      }
    },
    { deep: true }
  );

  return { team, size, hasPokemon, addToTeam, removeFromTeam, clearTeam };
});
