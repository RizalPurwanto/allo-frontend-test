
<script lang="ts" setup>
import { error, fetchRockets, loading, rockets } from '@/store/rocketStore';
import { onMounted } from 'vue';

  onMounted(() => {
    fetchRockets();
  })
</script>
<template>
  <div v-if="loading">
      Loading rockets.....
    </div>

    <div v-else-if="error">
      <p>{{ error }}</p>
      <button @click="fetchRockets">
        Refetch
      </button>
    </div>

    <div v-else>
  {{ rockets }}
 </div>
</template>

