<script lang="ts" setup>
import { error, loading, rocketDetail, initialized, fetchRocketDetail } from '@/store/rocketStore';
import { formatCountry, formatNumber } from '@/utils/formatters';
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';


const route = useRoute();

onMounted(() => {
    if (!initialized.value) {
        fetchRocketDetail(Number(route.params.id))
    }
});




</script>
<template>
    <div v-if="loading">
        Loading detail.... <v-progress-circular />
    </div>

    <div v-else-if="error">
        <p>{{ error }}</p>
        <button @click="fetchRocketDetail(Number(route))">
            Refetch
        </button>
    </div>

    <div v-else>
        <div
            :style="{ display: 'flex', flexDirection: 'column', gap: '5px', padding: '4px', alignItems: 'center', backgroundColor: 'lightgrey', color: 'grey', width: '100%' }">
            <div>Rocket Name: {{ rocketDetail?.full_name }}</div>
            <Image :src="rocketDetail?.image_url" :alt="rocketDetail?.full_name" />
            <div>Country: {{ formatCountry(rocketDetail?.manufacturer?.country_code) || 'N/A' }}</div>
            <div>First Flight: {{ rocketDetail?.maiden_flight || 'No Data Available' }}</div>
            <div>
                Cost Per Launch: {{ (rocketDetail?.launch_cost) ? `${formatNumber(Number(rocketDetail?.launch_cost))}` :
                    'Not Specified'
                }}
            </div>
            <div>Description: {{ rocketDetail?.description || 'Description not yet available' }}</div>
        </div>
    </div>
    <router-link to="/rockets">
        Go To Rockets List
    </router-link>
</template>
