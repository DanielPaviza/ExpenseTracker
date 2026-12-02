<script setup lang="ts">
  import { SaveOutline, TrashOutline } from '@vicons/ionicons5'
  import { NButton, NIcon } from 'naive-ui'

  import { useI18n } from 'vue-i18n'

  const {
    showDelete,
    showReset,
    saveText,
    canSave = true,
  } = defineProps<{
    showDelete?: boolean
    showReset?: boolean
    saveText: string
    canSave?: boolean
  }>()

  const emit = defineEmits<{
    save: []
    reset: []
    delete: []
    cancel: []
  }>()

  const { t } = useI18n()
</script>

<template>
  <div class="flex w-full items-center justify-between gap-3">
    <div class="flex items-center gap-2">
      <n-button v-if="showDelete" quaternary type="error" @click="emit('delete')">
        <template #icon>
          <n-icon>
            <TrashOutline />
          </n-icon>
        </template>
        {{ t('dialogs.delete') }}
      </n-button>
      <n-button v-if="showReset" quaternary @click="emit('reset')">
        {{ t('common.reset') }}
      </n-button>
    </div>
    <div class="flex items-center gap-2.5">
      <n-button @click="emit('cancel')">
        {{ t('common.cancel') }}
      </n-button>
      <n-button :disabled="!canSave" type="primary" @click="emit('save')">
        <template #icon>
          <n-icon>
            <SaveOutline />
          </n-icon>
        </template>
        {{ saveText }}
      </n-button>
    </div>
  </div>
</template>
