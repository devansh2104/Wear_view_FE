import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    // Retrieve the token from AuthService or directly from localStorage
    // Using AuthService is cleaner but requires injection context which is valid here
    const authService = inject(AuthService);
    const token = authService.getToken();

    if (token) {
        // Clone the request and replace the original headers with
        // cloned headers, updated with the authorization.
        const authReq = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
        return next(authReq);
    }

    // send cloned request with header to the next handler.
    return next(req);
};
