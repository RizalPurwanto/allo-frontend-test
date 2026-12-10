<script setup lang="ts">
import type { Rocket } from '@/types/rocket';
import { formatNumber } from '@/utils/formatters';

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
    <li
        :style="{ display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px', backgroundColor: index % 2 === 0 ? 'grey' : 'lightgrey', color: index % 2 != 0 ? 'grey' : 'lightgrey', width: '20%' }">
        <div>Rocket Card</div>
        <div>Name: {{ rocket.full_name }}</div>
        <Image :src="rocket?.image_url" :alt="rocket.full_name" />
        <div>Description: {{ rocket.description || 'Description not yet available' }}</div>
        <div>Maiden Flight: {{ rocket.maiden_flight || 'No Data Available' }}</div>
        <div>Launch Cost: {{ (rocket.launch_cost) ? `${formatNumber(Number(rocket.launch_cost))}` : 'Not Specified' }}
        </div>
        <button @click="emit('select', rocket.id)">
            View Details
        </button>
    </li>
</template>