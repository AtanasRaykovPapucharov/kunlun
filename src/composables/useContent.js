import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { storyText } from 'src/data/story'
import { lessonsText } from 'src/data/lessons'

export function useContent () {
  const { locale } = useI18n()
  const story = computed(() => storyText(locale.value))
  const lessons = computed(() => lessonsText(locale.value))
  const styleName = (id) => lessons.value[id]?.name || id
  const scrollName = (id) => story.value.scrolls[id]?.name || id
  return { story, lessons, styleName, scrollName, locale }
}
