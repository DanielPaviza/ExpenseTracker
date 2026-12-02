<script setup lang="ts">
  import { OpenOutline } from '@vicons/ionicons5'
  import { NButton, NFormItem, NIcon, NInput } from 'naive-ui'

  import { type Component } from 'vue'
  import { useI18n } from 'vue-i18n'

  const { label, icon } = defineProps<{
    label: string
    icon?: Component
  }>()

  const { t } = useI18n()
  const url = defineModel<string>('url')
</script>

<template>
  <n-form-item :label="label" path="url">
    <div class="flex w-full gap-2">
      <n-input
        v-model:value="url"
        :placeholder="t('form.urlPlaceholder')"
        clearable
        class="min-w-0 flex-1"
      >
        <template v-if="icon" #prefix>
          <n-icon :component="icon" class="text-fg-muted" />
        </template>
      </n-input>
      <a v-if="url" :href="url" target="_blank">
        <n-button secondary type="primary" :title="t('form.openLink')">
          <template #icon>
            <n-icon>
              <OpenOutline />
            </n-icon>
          </template>
        </n-button>
      </a>
    </div>
  </n-form-item>
</template>
