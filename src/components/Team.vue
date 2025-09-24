<script setup>
import { computed } from 'vue';
import { useTeamStore } from '@/stores/team';
import ShowPoke from './ShowPoke.vue';

const teamStore = useTeamStore();

const team = computed(() => teamStore.team);

function remove(id) {
  teamStore.removeFromTeam(id);
}
</script>

<template>
  <section>
    <h3>Equipo actual ({{ team.length }} / 6)</h3>
    <div class="team-strip">
      <div v-for="p of team" :key="p.id" class="thumb">
        <img :src="p.image" :alt="p.name" />
      </div>
      <div v-if="team.length === 0">No hay pokemones en el equipo</div>
    </div>

    <div class="team-cards">
      <ShowPoke v-for="p of team" :key="p.id" :pokemon="p" />
    </div>
  </section>
</template>

<style scoped>
.team-strip {
  display: flex;
  gap: 12px;
  align-items: center;
  padding: 12px 0;
}
.team-strip .thumb img {
  width: 72px;
  height: 72px;
  object-fit: contain;
  border-radius: 8px;
  border: 1px solid rgba(15, 23, 42, 0.06);
  background: #fff;
  padding: 6px;
}
.team-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  margin-top: 12px;
}

h3 {
  margin: 0 0 8px;
  color: var(--primary);
}
</style>
