export const dictionary = {
  en: {
    ERROR_NETWORK_FAILURE: 'Unable to connect to the server. Please try again.',
    ERROR_DEFAULT: 'An unexpected error occurred.',
    ERROR_VALIDATION_FAILED: 'Please correct the highlighted fields.',
    ERR_NAME_TOO_SHORT: 'The name must be at least 3 characters long.',
    SUCCESS_DEFAULT: 'Operation completed successfully.',
    SUCCESS_CATEGORY_CREATED: 'Category successfully created.',
    SUCCESS_ITEM_DELETED: 'Item permanently deleted.'
  },
  ar: {
    ERROR_NETWORK_FAILURE: 'تعذر الاتصال بالخادم. يرجى المحاولة مرة أخرى.',
    ERROR_DEFAULT: 'حدث خطأ غير متوقع.',
    ERROR_VALIDATION_FAILED: 'يرجى تصحيح الحقول المميزة.',
    ERR_NAME_TOO_SHORT: 'يجب أن يتكون الاسم من 3 أحرف على الأقل.',
    SUCCESS_DEFAULT: 'تمت العملية بنجاح.',
    SUCCESS_CATEGORY_CREATED: 'تم إنشاء الفئة بنجاح.',
    SUCCESS_ITEM_DELETED: 'تم حذف العنصر نهائيًا.'
  }
};

export const getCurrentLanguage = () => localStorage.getItem('app_lang') || 'en';