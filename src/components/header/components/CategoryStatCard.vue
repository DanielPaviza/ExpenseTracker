<script setup lang="ts">
  import { BuildOutline } from '@vicons/ionicons5'
  import { NIcon } from 'naive-ui'

  import { ref } from 'vue'

  import DonutChart from '@/components/header/components/DonutChart.vue'
  import BulkEditActionContext from '@/components/shared/BulkEditActionContext.vue'
  import { useAppNavigation } from '@/composables/useAppNavigation'
  import { BulkEdit } from '@/constants/bulkEdit'

  const actionContextMouseEvent = ref<MouseEvent | null>(null)
  const { openBulkEdit } = useAppNavigation()

  function handleContextMenu(event: MouseEvent): void {
    event.preventDefault()
    actionContextMouseEvent.value = event
  }

  const emit = defineEmits<{
    (e: 'click'): void
  }>()

  const {
    title,
    totalPriceText,
    count,
    purchasesLabel,
    monthlyAverageText,
    monthLabel,
    percent,
    color,
    selected,
    canBeEdited,
    priceHidden = false,
  } = defineProps<{
    title: string
    totalPriceText: string
    count: number
    purchasesLabel: string
    monthlyAverageText: string
    monthLabel: string
    percent: number
    color: string
    selected: boolean
    canBeEdited: boolean
    priceHidden?: boolean
  }>()

  // Blurred placeholder values keep the card layout the same as for visible categories
  const HIDDEN_COUNT_CLASS = 'blur-[3px] opacity-80 select-none'
  const HIDDEN_TOTAL_PRICE_CLASS = 'blur-[7px] opacity-70 select-none'
  const HIDDEN_MONTHLY_PRICE_CLASS = 'blur-[4px] opacity-70 select-none'

  const handleGotoEditCategory = (event: MouseEvent): void => {
    event.stopPropagation()
    if (!canBeEdited) return
    openBulkEdit(BulkEdit.category, title)
  }
</script>

<template>
  <div
    class="group relative flex cursor-pointer items-center justify-between gap-4 rounded-xl border p-5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-card"
    :class="
      selected
        ? 'border-primary bg-primary-soft ring-1 ring-primary'
        : 'border-line bg-surface hover:border-primary/40'
    "
    @click="emit('click')"
    @contextmenu="handleContextMenu"
  >
    <div class="min-w-0 flex-1">
      <div class="mb-2 flex items-center gap-2">
        <span class="size-2.5 shrink-0 rounded-full" :style="{ backgroundColor: color }" />
        <div class="truncate font-medium text-fg">{{ title }}</div>
      </div>
      <div
        class="text-xl font-semibold tabular-nums text-fg"
        :class="{ [HIDDEN_TOTAL_PRICE_CLASS]: priceHidden }"
        :aria-hidden="priceHidden"
      >
        {{ totalPriceText }}
      </div>
      <div class="mt-1 flex flex-wrap items-center gap-1 text-xs text-fg-muted">
        <span>
          <span :class="{ [HIDDEN_COUNT_CLASS]: priceHidden }" :aria-hidden="priceHidden"
            >{{ count }}×</span
          >
          {{ purchasesLabel }}
        </span>
        <span class="text-fg-subtle">•</span>
        <span>
          <span :class="{ [HIDDEN_MONTHLY_PRICE_CLASS]: priceHidden }" :aria-hidden="priceHidden">{{
            monthlyAverageText
          }}</span>/{{ monthLabel }}
        </span>
      </div>
    </div>

    <div class="size-14 shrink-0">
      <DonutChart :percent="percent" :color="color" :hidden="priceHidden" />
    </div>

    <button
      v-if="canBeEdited"
      type="button"
      class="absolute top-2 right-2 rounded-md p-1 text-fg-subtle opacity-0 transition group-hover:opacity-100 hover:bg-surface-3 hover:text-warning"
      @click="handleGotoEditCategory"
    >
      <n-icon size="15"><BuildOutline /></n-icon>
    </button>
  </div>
  <BulkEditActionContext
    v-if="canBeEdited"
    :mouse-event="actionContextMouseEvent"
    :on-edit="handleGotoEditCategory"
  />
</template>
