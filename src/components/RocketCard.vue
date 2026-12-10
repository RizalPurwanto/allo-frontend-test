<script setup lang="ts">
import type { Rocket } from '@/types/rocket';

const props = defineProps<{
    rocket: Rocket;
    index: number;
}>()

console.log(props)
const emit = defineEmits<{
    select: [id: number]
}>()
</script>
<template>
    <div
        :style="{ display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px', backgroundColor: index % 2 === 0 ? 'grey' : 'lightgrey', color: index % 2 != 0 ? 'grey' : 'lightgrey', width: '20%' }">
        <div>Rocket Name: {{ rocket.full_name }}</div>
        <Image :src="rocket?.image_url" :alt="rocket.full_name" />
        <div>Description: {{ rocket.description || 'Description not yet available' }}</div>

        <button @click="emit('select', rocket.id)">
            View Details
        </button>
    </div>
</template>