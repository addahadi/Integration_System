import apiClient from './apiClient';
import { queryClient } from './queryClientSetup';
import { dictionary, getCurrentLanguage } from './translations';

class ApiManager {
  static execute({ queryKey, endpoint, onStart, onSuccess, onError, onFinal }) {
    if (onStart) onStart();
    queryClient.fetchQuery({
      queryKey,
      queryFn: ({ signal }) => apiClient.get(endpoint, { signal })
    })
      .then((response) => onSuccess && onSuccess(response.data))
      .catch((err) => {
        if (err?.isCancelled) return;
        const lang = getCurrentLanguage();
        const msg = dictionary[lang][err?.messageKey || 'ERROR_DEFAULT'] || dictionary[lang]['ERROR_DEFAULT'];
        if (onError) onError({ message: msg });
      })
      .finally(() => onFinal && onFinal());
  }

  static executeMutation({ mutationFn, invalidateKeys = [], optimisticConfig = null, onProgress, onStart, onSuccess, onError, onFinal }) {
    if (onStart) onStart();
    let prev = null;
    if (optimisticConfig) {
      prev = queryClient.getQueryData(optimisticConfig.queryKey);
      queryClient.setQueryData(optimisticConfig.queryKey, optimisticConfig.newData);
    }

    const config = onProgress ? { onUploadProgress: (e) => onProgress(Math.round((e.loaded * 100) / e.total)) } : {};

    mutationFn(config)
      .then((res) => {
        const lang = getCurrentLanguage();
        const msg = dictionary[lang][res?.messageKey || 'SUCCESS_DEFAULT'];
        invalidateKeys.forEach(k => queryClient.invalidateQueries({ queryKey: k }));
        if (onSuccess) onSuccess(res.data, msg);
      })
      .catch((err) => {
        if (optimisticConfig && prev) queryClient.setQueryData(optimisticConfig.queryKey, prev);
        const lang = getCurrentLanguage();
        const msg = dictionary[lang][err?.messageKey || 'ERROR_DEFAULT'];
        let fields = null;
        if (err?.fields) {
          fields = {};
          Object.entries(err.fields).forEach(([k, v]) => fields[k] = dictionary[lang][v]);
        }
        if (onError) onError({ message: msg, fields });
      })
      .finally(() => onFinal && onFinal());
  }
}

export default ApiManager;