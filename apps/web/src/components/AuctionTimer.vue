<template>
  <div class="auction-timer" :class="{ expired: isExpired }">
    <template v-if="!isExpired">
      ⏳ {{ formatted }}
    </template>

    <template v-else>
      🔴 Аукціон завершено
    </template>
  </div>
</template>

<script setup lang="ts">
import dayjs from "dayjs";
import duration from "dayjs/plugin/duration";
import { computed, onMounted, onUnmounted, ref } from "vue";

dayjs.extend(duration);

const props = defineProps<{
  endsAt: string;
}>();

const now = ref(Date.now());

let interval: number;

onMounted(() => {
  interval = window.setInterval(() => {
    now.value = Date.now();
  }, 1000);
});

onUnmounted(() => {
  clearInterval(interval);
});

const diff = computed(() => {
  return new Date(props.endsAt).getTime() - now.value;
});

const isExpired = computed(() => diff.value <= 0);

const formatted = computed(() => {
  const durationObj = dayjs.duration(diff.value);

  const hours = Math.floor(durationObj.asHours());
  const minutes = durationObj.minutes();
  const seconds = durationObj.seconds();

  return `${hours}г ${minutes}хв ${seconds}с`;
});
</script>