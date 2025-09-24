<script setup>
import { computed } from 'vue';
import { useTeamStore } from '@/stores/team';

const props = defineProps({
  pokemon: {
    type: Object,
    required: true,
  },
  isLoading: {
    type: Boolean,
    default: false,
  },
});

const teamStore = useTeamStore();

const inTeam = computed(() => {
  return props.pokemon && teamStore.hasPokemon(props.pokemon.id);
});

function toggleTeam() {
  if (!props.pokemon) return;
  if (inTeam.value) {
    teamStore.removeFromTeam(props.pokemon.id);
  } else {
    teamStore.addToTeam(props.pokemon);
  }
}
</script>

<template>
  <section class="card">
    <div v-if="isLoading">Cargando...</div>
    <div v-else>
      <h2>
        {{ pokemon.name }}
        <small v-if="pokemon.genus"> — {{ pokemon.genus }}</small>
      </h2>
      <img :src="pokemon.image" :alt="pokemon.name" />

      <p class="flavor" v-if="pokemon.flavor_text">{{ pokemon.flavor_text }}</p>

      <div class="meta">
        <div class="meta-item">
          <strong>Altura:</strong> {{ pokemon.height }}
        </div>
        <div class="meta-item"><strong>Peso:</strong> {{ pokemon.weight }}</div>
      </div>

      <div class="types">
        <span class="type" v-for="t in pokemon.types" :key="t">{{ t }}</span>
      </div>

      <div class="abilities">
        <strong>Habilidades:</strong>
        <span v-for="a in pokemon.abilities" :key="a.name"
          >{{ a.name }}<span v-if="a.hidden"> (oculta)</span
          >{{
            a !== pokemon.abilities[pokemon.abilities.length - 1] ? ', ' : ''
          }}</span
        >
      </div>

      <div class="stats">
        <strong>Stats:</strong>
        <ul>
          <li v-for="s in pokemon.stats" :key="s.name">
            {{ s.name }}: {{ s.value }}
          </li>
        </ul>
      </div>

      <div class="moves" v-if="pokemon.moves && pokemon.moves.length">
        <strong>Movimientos (muestra):</strong>
        <div class="moves-list">
          <span v-for="m in pokemon.moves" :key="m" class="move">{{ m }}</span>
        </div>
      </div>

      <div style="margin-top: 12px">
        <button
          :class="inTeam ? 'remove-button' : 'add-button'"
          @click="toggleTeam"
        >
          {{ inTeam ? 'Remover del equipo' : 'Agregar al equipo' }}
        </button>
      </div>
    </div>
  </section>
</template>

<!-- styles moved to global styles.css -->
