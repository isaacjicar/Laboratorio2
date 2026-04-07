import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

    const auth = localStorage.getItem('auth');

    if (auth) {
      const clonedRequest = req.clone({
        setHeaders: {
          Authorization: `Basic ${auth}`
        }
      });

      return next.handle(clonedRequest);
    }

    return next.handle(req);
  }
}