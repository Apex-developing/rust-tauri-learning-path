import courseDataEn from '../generated/course-data.en.json';
import courseDataUk from '../generated/course-data.uk.json';
import type { CourseData, ModuleData } from '../types/course';
import type { Language } from './i18n';

const COURSE_DATA_BY_LANGUAGE: Record<Language, CourseData> = {
  en: courseDataEn as CourseData,
  uk: courseDataUk as CourseData
};

export const COURSE_DATA: CourseData = COURSE_DATA_BY_LANGUAGE.en;

export function getCourseData(language: Language): CourseData {
  return COURSE_DATA_BY_LANGUAGE[language] ?? COURSE_DATA_BY_LANGUAGE.en;
}

export function getModuleById(id: string, language: Language = 'en'): ModuleData | undefined {
  return getCourseData(language).modules.find((module) => module.id === id);
}

export function getModuleIndex(moduleId: string): number {
  return COURSE_DATA.modules.findIndex((module) => module.id === moduleId);
}

export function getNextUnlockedModuleId(currentModuleId: string): string | undefined {
  const currentIndex = getModuleIndex(currentModuleId);
  if (currentIndex === -1) return undefined;

  return COURSE_DATA.modules[currentIndex + 1]?.id;
}
