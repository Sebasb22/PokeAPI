<script setup>
import { usePokemonSearch } from '@/composables/usePokemonSearch';
import ShowPoke from './ShowPoke.vue';
const { query, onSearch, pokemon, loading, error } = usePokemonSearch();

function handleSearch() {
  onSearch();
  // clear input after triggering the search
  if (query && typeof query === 'object' && 'value' in query) query.value = '';
}
</script>

<template>
  <div class="container">
    <nav>
      <form @submit.prevent="handleSearch">
        <input v-model="query" placeholder="Ej: Ditto" />
        <button type="submit">Buscar</button>
      </form>
    </nav>

    <ShowPoke v-if="pokemon" :pokemon="pokemon" :is-loading="loading" />
  </div>
</template>
