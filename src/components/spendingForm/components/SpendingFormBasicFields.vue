<script setup lang="ts">
  import { DocumentTextOutline, LinkOutline } from '@vicons/ionicons5'
  import { NDatePicker, NFormItem, NInput, NSelect, type SelectOption } from 'naive-ui'

  import { computed } from 'vue'
  import { useI18n } from 'vue-i18n'

  import FormSection from '@/components/spendingForm/components/SpendingFormSection.vue'
  import FormUrlInput from '@/components/spendingForm/components/SpendingFormUrlInput.vue'
  import type { Spending } from '@/types/Spending'

  const MAX_SUGGESTED_TAGS = 6

  const { categoryOptions, subCategoryOptions, payerOptions, storeOptions, tagOptions } =
    defineProps<{
      categoryOptions: SelectOption[]
      subCategoryOptions: SelectOption[]
      payerOptions: SelectOption[]
      storeOptions: SelectOption[]
      tagOptions: SelectOption[]
    }>()

  const { t } = useI18n()

  const formData = defineModel<Spending>('formData', { required: true })

  const createdAtTimestamp = computed({
    get: (): number => formData.value.createdAt.getTime() || Date.now(),
    set: (value: number): void => {
      formData.value.createdAt = new Date(value)
    },
  })

  // Most used tags of the selected category that are not selected yet (tagOptions are sorted by usage)
  const suggestedTags = computed((): string[] => {
    if (!formData.value.category) return []
    return tagOptions
      .map((option) => String(option.value))
      .filter((tag) => !formData.value.tags.includes(tag))
      .slice(0, MAX_SUGGESTED_TAGS)
  })

  const addTag = (tag: string): void => {
    formData.value.tags = [...formData.value.tags, tag]
  }
</script>

<template>
  <div class="flex min-w-0 flex-1 flex-col gap-4">
    <!-- Classification -->
    <FormSection :index="1" :title="t('form.sectionClassification')">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <n-form-item :label="t('form.category')" path="category">
          <n-select
            v-model:value="formData.category"
            :options="categoryOptions"
            :placeholder="t('form.selectCategory')"
            filterable
            tag
          />
        </n-form-item>

        <n-form-item :label="t('form.subCategory')" path="subCategory">
          <n-select
            v-model:value="formData.subCategory"
            :options="subCategoryOptions"
            :placeholder="t('form.selectSubCategory')"
            filterable
            tag
          />
        </n-form-item>
      </div>

      <div class="flex flex-col gap-2">
        <n-form-item :label="t('form.tags')" path="tags">
          <n-select
            v-model:value="formData.tags"
            :options="tagOptions"
            :placeholder="t('form.addTagPlaceholder')"
            filterable
            multiple
            tag
            clearable
          />
        </n-form-item>
        <div v-if="suggestedTags.length > 0" class="flex flex-wrap items-center gap-1.5">
          <span class="text-xs text-fg-muted">
            {{ t('form.frequentTags', { category: formData.category }) }}
          </span>
          <button
            v-for="tag in suggestedTags"
            :key="tag"
            type="button"
            class="h-6.5 cursor-pointer rounded-full border border-dashed border-line-strong bg-surface px-2.5 text-xs text-fg-muted transition hover:border-primary hover:bg-primary-soft hover:text-primary"
            @click="addTag(tag)"
          >
            + {{ tag }}
          </button>
        </div>
      </div>
    </FormSection>

    <!-- Product -->
    <FormSection :index="2" :title="t('form.sectionProduct')">
      <n-form-item :label="t('form.name')" path="name">
        <n-input v-model:value="formData.name" :placeholder="t('form.namePlaceholder')" />
      </n-form-item>

      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <n-form-item :label="t('form.type')" path="type">
          <n-input v-model:value="formData.type" :placeholder="t('form.typePlaceholder')" />
        </n-form-item>

        <n-form-item :label="t('form.storeCode')" path="storeCode">
          <n-input v-model:value="formData.storeCode" placeholder="" clearable />
        </n-form-item>

        <n-form-item :label="t('form.dimensions')" path="dimensions">
          <n-input v-model:value="formData.dimensions" placeholder="" clearable />
        </n-form-item>
      </div>
    </FormSection>

    <!-- Where & when -->
    <FormSection :index="3" :title="t('form.sectionWhereWhen')">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <n-form-item :label="t('form.creationDate')" path="createdAt">
          <n-date-picker
            v-model:value="createdAtTimestamp"
            type="datetime"
            placeholder=""
            class="w-full"
            format="dd.MM.yyyy HH:mm"
          />
        </n-form-item>

        <n-form-item :label="t('form.payer')" path="payer">
          <n-select
            v-model:value="formData.payer"
            :options="payerOptions"
            :placeholder="t('form.selectPayer')"
            filterable
            tag
          />
        </n-form-item>

        <n-form-item :label="t('form.store')" path="store">
          <n-select
            v-model:value="formData.store"
            :options="storeOptions"
            :placeholder="t('form.selectStore')"
            filterable
            tag
            clearable
          />
        </n-form-item>
      </div>
    </FormSection>

    <!-- Links & notes -->
    <FormSection :index="4" :title="t('form.sectionLinksNotes')" :hint="t('form.optional')">
      <div class="grid grid-cols-1 gap-4 md:grid-cols-2">
        <FormUrlInput v-model:url="formData.url!" :label="t('form.url')" :icon="LinkOutline" />
        <FormUrlInput
          v-model:url="formData.technicalDocumentUrl!"
          :label="t('form.technicalDocument')"
          :icon="DocumentTextOutline"
        />
      </div>

      <n-form-item :label="t('form.description')" path="description">
        <n-input
          v-model:value="formData.description"
          type="textarea"
          :placeholder="t('form.descriptionPlaceholder')"
          :autosize="{ minRows: 3, maxRows: 8 }"
          clearable
        />
      </n-form-item>
    </FormSection>
  </div>
</template>
