<script setup lang="ts">
  const { index, title, hint } = defineProps<{
    index?: number
    title: string
    hint?: string
  }>()
</script>

<template>
  <section class="card flex flex-col gap-4 p-5">
    <div class="flex min-h-7 items-center gap-2.5">
      <span
        v-if="index !== undefined"
        class="flex size-6.5 shrink-0 items-center justify-center rounded-lg bg-primary-soft text-xs font-bold text-primary"
      >
        {{ index }}
      </span>
      <h3 class="text-[15px] font-semibold text-fg">{{ title }}</h3>
      <span v-if="hint" class="text-xs text-fg-muted">{{ hint }}</span>
      <div v-if="$slots.extra" class="ms-auto flex items-center gap-2">
        <slot name="extra" />
      </div>
    </div>
    <slot />
  </section>
</template>
