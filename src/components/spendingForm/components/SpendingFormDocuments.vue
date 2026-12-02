<script setup lang="ts">
  import { AddOutline, CloudUploadOutline } from '@vicons/ionicons5'
  import { NButton, NIcon } from 'naive-ui'

  import { ref } from 'vue'
  import { useI18n } from 'vue-i18n'

  import FormDocumentCard from '@/components/spendingForm/components/SpendingFormDocumentCard.vue'
  import { useDocumentsDragDrop } from '@/composables/useDocumentsDragDrop'
  import { useFileHandler } from '@/composables/useFileHandler'
  import { SpendingDocument } from '@/types/SpendingDocument'

  const { convertDocumentPath } = useFileHandler()

  const documents = defineModel<SpendingDocument[]>('documents', { required: true })

  const documentsToUpload = defineModel<SpendingDocument[]>('documentsToUpload', {
    default: () => [],
  })
  const documentsToDelete = defineModel<SpendingDocument[]>('documentsToDelete', {
    default: () => [],
  })

  const { t } = useI18n()
  const fileInputRef = ref<HTMLInputElement | null>(null)

  // Drag and drop functionality
  const { isDragging, handleDragOver, handleDragLeave, handleDrop, handleFileSelect } =
    useDocumentsDragDrop(documentsToUpload)

  // Trigger file input click
  function openFilePicker(event?: Event): void {
    event?.stopPropagation()
    fileInputRef.value?.click()
  }

  const deleteDocument = (index: number): void => {
    documentsToDelete.value.push(documents.value[index])
    documents.value.splice(index, 1)
  }

  const deleteNewDocument = (index: number): void => {
    documentsToUpload.value.splice(index, 1)
  }
</script>

<template>
  <!-- Hidden file input -->
  <input
    ref="fileInputRef"
    type="file"
    multiple
    accept="*/*"
    class="hidden"
    @change="handleFileSelect"
  />
  <section
    class="drop-zone card flex flex-col gap-3.5 p-5"
    :class="{ 'drop-zone-active': isDragging }"
    @dragover="handleDragOver"
    @dragleave="handleDragLeave"
    @drop="handleDrop"
  >
    <div class="flex min-h-7 items-center justify-between gap-2">
      <h3 class="text-[15px] font-semibold text-fg">{{ t('form.documents') }}</h3>
      <NButton
        size="small"
        type="primary"
        secondary
        :title="t('form.addDocument')"
        @click.stop="openFilePicker"
      >
        <template #icon>
          <NIcon>
            <AddOutline />
          </NIcon>
        </template>
      </NButton>
    </div>

    <div v-if="documents.length > 0 || documentsToUpload.length > 0" class="flex flex-wrap gap-3">
      <FormDocumentCard
        v-for="(_doc, index) in documents"
        :key="`document-${index}`"
        v-model="documents[index]"
        :document-path="convertDocumentPath(documents[index].path)"
        @delete-document="deleteDocument(index)"
      />
      <FormDocumentCard
        v-for="(_doc, index) in documentsToUpload"
        :key="`new-document-${index}`"
        v-model="documentsToUpload[index]"
        :document-path="documentsToUpload[index].path"
        @delete-document="deleteNewDocument(index)"
      />
    </div>

    <button
      type="button"
      class="flex cursor-pointer flex-col items-center gap-2 rounded-xl border-[1.5px] border-dashed border-line-strong bg-surface-2 px-4 py-5 transition hover:border-primary hover:bg-primary-soft"
      @click="openFilePicker"
    >
      <span
        class="flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-primary"
      >
        <NIcon size="20" :component="CloudUploadOutline" />
      </span>
      <span class="text-sm font-semibold text-fg">{{ t('form.dropFiles') }}</span>
      <span class="text-center text-xs text-fg-muted">{{ t('form.dropFilesHint') }}</span>
    </button>
  </section>
</template>

<style scoped>
  .drop-zone {
    transition: all 0.3s ease;
  }

  .drop-zone-active {
    border-color: var(--primary);
    background-color: var(--primary-soft);
  }
</style>
