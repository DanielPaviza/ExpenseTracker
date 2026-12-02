<script setup lang="ts">
  import { GiftOutline, TimeOutline } from '@vicons/ionicons5'
  import { NFormItem, NIcon, NInputNumber, NSwitch } from 'naive-ui'
  import { storeToRefs } from 'pinia'

  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'

  import { formatCurrency } from '@/composables/useCurrencyFormat'
  import { useSettingsStore } from '@/stores/settingsStore'
  import type { Spending } from '@/types/Spending'

  const { t } = useI18n()
  const { settings } = storeToRefs(useSettingsStore())

  const formData = defineModel<Spending>('formData', { required: true })

  const totalPrice = computed(
    (): number => (formData.value.quantity || 0) * (formData.value.unitPrice || 0),
  )

  type StatusKey = 'isToBePaid' | 'isFree'

  const statusItems = computed(() => [
    {
      key: 'isToBePaid' as StatusKey,
      title: t('form.toBePaid'),
      description: t('form.toBePaidDescription'),
      icon: TimeOutline,
      activeClass: 'bg-warning/15 text-warning',
    },
    {
      key: 'isFree' as StatusKey,
      title: t('form.free'),
      description: t('form.freeDescription'),
      icon: GiftOutline,
      activeClass: 'bg-success/15 text-success',
    },
  ])

  const toggleStatus = (key: StatusKey): void => {
    formData.value[key] = !formData.value[key]
  }
</script>

<template>
  <div class="flex flex-col gap-4">
    <!-- Price -->
    <section class="card overflow-hidden">
      <div class="flex flex-col gap-4 p-5">
        <h3 class="text-[15px] font-semibold text-fg">{{ t('form.price') }}</h3>
        <div class="grid grid-cols-[128px_minmax(0,1fr)] gap-3">
          <n-form-item :label="t('form.quantity')" path="quantity">
            <n-input-number
              v-model:value="formData.quantity"
              :min="0"
              :step="1"
              button-placement="both"
              placeholder="1"
              class="w-full"
            />
          </n-form-item>
          <n-form-item :label="t('form.unitPriceShort')" path="unitPrice">
            <n-input-number
              v-model:value="formData.unitPrice"
              :min="0"
              :step="100"
              :show-button="false"
              placeholder="0"
              class="w-full"
            >
              <template #suffix>
                <span class="text-fg-muted">{{ settings.currencySymbol }}</span>
              </template>
            </n-input-number>
          </n-form-item>
        </div>
      </div>
      <div
        class="flex items-end justify-between gap-3 border-t border-primary/15 bg-primary-soft px-5 py-4"
      >
        <div class="flex flex-col gap-0.5">
          <span class="text-xs font-semibold tracking-wider text-primary uppercase">
            {{ t('form.total') }}
          </span>
          <span class="text-xs tabular-nums text-fg-muted">
            {{ formData.quantity || 0 }} × {{ formatCurrency(formData.unitPrice || 0) }}
          </span>
        </div>
        <span class="text-[28px] leading-none font-bold tracking-tight tabular-nums text-primary">
          {{ formatCurrency(totalPrice) }}
        </span>
      </div>
    </section>

    <!-- Status -->
    <section class="card flex flex-col p-2">
      <button
        v-for="item in statusItems"
        :key="item.key"
        type="button"
        role="switch"
        :aria-checked="formData[item.key]"
        class="flex cursor-pointer items-center gap-3 rounded-[10px] p-3 text-left transition hover:bg-surface-2"
        @click="toggleStatus(item.key)"
      >
        <span
          class="flex size-9 shrink-0 items-center justify-center rounded-[10px] transition"
          :class="formData[item.key] ? item.activeClass : 'bg-surface-3 text-fg-muted'"
        >
          <n-icon size="18" :component="item.icon" />
        </span>
        <span class="flex min-w-0 flex-1 flex-col gap-0.5">
          <span class="text-sm font-semibold text-fg">{{ item.title }}</span>
          <span class="text-xs text-fg-muted">{{ item.description }}</span>
        </span>
        <n-switch :value="formData[item.key]" class="pointer-events-none" />
      </button>
    </section>
  </div>
</template>
