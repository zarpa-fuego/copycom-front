import {HttpInterceptorFn} from '@angular/common/http';
import {environment} from '../../environments/environment';

export const urlInterceptor: HttpInterceptorFn = (req, next) => {

  const isAbsoluteUrl = req.url.startsWith('http://') || req.url.startsWith('https://');
  if (!isAbsoluteUrl) {
    const urlChange = req.clone({
      url: `${environment.API_URL}${req.url}`,
    })
    return next(urlChange);
  }

  return next(req);
};
