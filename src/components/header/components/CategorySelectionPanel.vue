<script setup lang="ts">
  import { CloseOutline } from '@vicons/ionicons5'
  import { NButton, NIcon } from 'naive-ui'
  import { storeToRefs } from 'pinia'

  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'

  import CategoryStatCard from '@/components/header/components/CategoryStatCard.vue'
  import { useCategoryStats } from '@/composables/useCategoryStats'
  import { formatCurrency } from '@/composables/useCurrencyFormat'
  import { useSettingsStore } from '@/stores/settingsStore'
  import { useSpendingsStore } from '@/stores/spendingsStore'

  const emit = defineEmits<{
    (e: 'select', category: string | null): void
    (e: 'close'): void
  }>()

  const { t } = useI18n()
  const store = useSpendingsStore()
  const { categoryView } = storeToRefs(store)
  const { settings } = storeToRefs(useSettingsStore())

  const { categoryStats, allCategoriesStat, isSelected } = useCategoryStats(categoryView)

  type CategoryCardVm = {
    key: string
    category: string | null
    title: string
    totalPriceText: string
    count: number
    monthlyAverageText: string
    percent: number
    color: string
    selected: boolean
    canBeEdited: boolean
    priceHidden: boolean
  }

  const HIDDEN_PLACEHOLDER = { total: 12345, count: 42, monthlyAverage: 1234 } as const

  const purchasesLabel = computed(() => t('categoryPanel.purchases'))
  const monthLabel = computed(() => t('categoryPanel.month'))

  const cards = computed<CategoryCardVm[]>(() => {
    const all = allCategoriesStat.value

    const allCard: CategoryCardVm = {
      key: '__all__',
      category: null,
      title: t('common.allCategories'),
      totalPriceText: formatCurrency(all.totalPrice),
      count: all.count,
      monthlyAverageText: formatCurrency(all.monthlyAverage),
      percent: 100,
      color: all.color,
      selected: isSelected(null),
      canBeEdited: false,
      priceHidden: false,
    }

    const categoryCards: CategoryCardVm[] = categoryStats.value.map((stat) => {
      const priceHidden = settings.value.hiddenPriceCategories.includes(stat.name)
      // Hidden categories get fixed placeholder values (shown blurred), so real ones never reach the DOM
      return {
        key: stat.name,
        category: stat.name,
        title: stat.name,
        totalPriceText: formatCurrency(priceHidden ? HIDDEN_PLACEHOLDER.total : stat.totalPrice),
        count: priceHidden ? HIDDEN_PLACEHOLDER.count : stat.count,
        monthlyAverageText: formatCurrency(
          priceHidden ? HIDDEN_PLACEHOLDER.monthlyAverage : stat.monthlyAverage,
        ),
        percent: priceHidden ? 0 : stat.percent,
        color: stat.color,
        selected: isSelected(stat.name),
        canBeEdited: true,
        priceHidden,
      }
    })

    // Hidden categories go last, so their position does not reveal the spending ranking
    const visibleCards = categoryCards.filter((card) => !card.priceHidden)
    const hiddenCards = categoryCards.filter((card) => card.priceHidden)

    return [allCard, ...visibleCards, ...hiddenCards]
  })

  const handleSelectCategory = (category: string | null) => {
    emit('select', category)
  }
</script>

<template>
  <div class="flex min-h-0 flex-col">
    <div class="flex items-center justify-between border-b border-line px-6 py-4">
      <div>
        <h2 class="text-lg font-semibold text-fg">{{ t('header.selectCategory') }}</h2>
        <p class="text-sm text-fg-muted">{{ cards.length - 1 }} {{ t('summary.categories') }}</p>
      </div>
      <n-button quaternary circle @click="emit('close')">
        <template #icon>
          <n-icon><CloseOutline /></n-icon>
        </template>
      </n-button>
    </div>

    <div class="grid min-h-0 grid-cols-1 gap-3 overflow-y-auto p-6 sm:grid-cols-2 lg:grid-cols-3">
      <CategoryStatCard
        v-for="card in cards"
        :key="card.key"
        :title="card.title"
        :total-price-text="card.totalPriceText"
        :count="card.count"
        :purchases-label="purchasesLabel"
        :monthly-average-text="card.monthlyAverageText"
        :month-label="monthLabel"
        :percent="card.percent"
        :color="card.color"
        :selected="card.selected"
        :can-be-edited="card.canBeEdited"
        :price-hidden="card.priceHidden"
        @click="handleSelectCategory(card.category)"
      />
    </div>
  </div>
</template>
