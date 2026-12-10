
<script lang="ts" setup>
import { error, fetchRockets, loading, rockets } from '@/store/rocketStore';
import { onMounted } from 'vue';

  onMounted(() => {
    fetchRockets();
  })
</script>
<template>
  <div v-if="loading">
      Loading rockets.... <v-progress-circular></v-progress-circular>
    </div>

    <div v-else-if="error">
      <p>{{ error }}</p>
      <button @click="fetchRockets">
        Refetch
      </button>
    </div>

    <div v-else>
      <div :style="{ display: 'flex', gap: '5px', flexWrap: 'wrap' }">
        <RocketCard v-for="(rocket, index) in rockets" :key="rocket.id" :rocket="rocket" :index="index"
           />
      </div>
 </div>
</template>

