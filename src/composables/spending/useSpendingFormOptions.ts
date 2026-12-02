import { useSpendingsStore } from '@stores/spendingsStore'
import { type SelectOption } from 'naive-ui'

import { type ComputedRef, computed } from 'vue'

import { type Spending } from '@/types/Spending'

export function useSpendingFormOptions(formData: ComputedRef<Spending>) {
  const store = useSpendingsStore()

  const categoryOptions = computed(() => {
    return store.categories.map((cat) => ({ label: cat, value: cat }))
  })

  const subCategoryOptions = computed(() => {
    return store.subCategories.map((subCat) => ({ label: subCat, value: subCat }))
  })

  const payerOptions = computed(() => {
    return store.payers.map((payer) => ({ label: payer, value: payer }))
  })

  const tableGroupOptions = computed(() => {
    const allTableGroups: SelectOption[] = store.tableGroups.map((tableGroup) => ({
      label: tableGroup,
      value: tableGroup,
    }))
    // Ensure current tableGroup is included in options, but not duplicated
    if (
      formData.value.tableGroup &&
      !allTableGroups.find((tg) => tg.value === formData.value.tableGroup)
    )
      allTableGroups.push({ label: formData.value.tableGroup, value: formData.value.tableGroup })

    return allTableGroups
  })

  const storeOptions = computed(() => {
    return store.stores.map((store) => ({ label: store, value: store }))
  })

  // Distinct tags of the category selected in the form, sorted by usage (all tags when no category is selected)
  const categoryTags = computed((): string[] => {
    const category = formData.value.category
    const countMap = new Map<string, number>()
    for (const s of store.allSpendings)
      if (!category || s.category === category)
        for (const tag of s.tags ?? []) countMap.set(tag, (countMap.get(tag) || 0) + 1)

    return Array.from(countMap.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag)
  })

  const tagOptions = computed(() => {
    const allTags: SelectOption[] = categoryTags.value.map((tag) => ({ label: tag, value: tag }))
    // Ensure already selected tags stay in options, even when they belong to another category
    for (const tag of formData.value.tags ?? [])
      if (!allTags.find((option) => option.value === tag)) allTags.push({ label: tag, value: tag })

    // Ensure current tableGroup is included in tags options, but not duplicated
    if (
      formData.value.tableGroup &&
      !allTags.find((tag) => tag.value === formData.value.tableGroup)
    )
      allTags.push({ label: formData.value.tableGroup, value: formData.value.tableGroup })

    return allTags
  })

  return {
    categoryOptions,
    subCategoryOptions,
    payerOptions,
    tableGroupOptions,
    storeOptions,
    tagOptions,
  }
}
