import { HttpInterceptorFn } from '@angular/common/http';

const CATS_API_BASE_URL = 'https://api.thecatapi.com';
const API_KEY_HEADER = 'x-api-key';

export const catsApiKeyInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith(CATS_API_BASE_URL)) {
    return next(request);
  }

  return next(
    request.clone({ setHeaders: { [API_KEY_HEADER]: import.meta.env.NG_APP_CATS_API_KEY } }),
  );
};
