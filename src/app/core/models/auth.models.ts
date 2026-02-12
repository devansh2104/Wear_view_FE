export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
    role: 'USER' | 'ADMIN';
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    // Add other fields if returned, spec says "LoginResponse" but doesn't detail fields besides implicit token usually
    // Assuming it returns a token and maybe user info. 
    // If not specified, usually standard JWT auth returns { accessToken: string, ... }
    // Spec says: "The token must be included in the Authorization header".
}

export interface VerifyOtpRequest {
    email: string;
    otp: string;
}

export interface ResendOtpRequest {
    email: string; // inferred
}

export interface ForgotPasswordRequest {
    email: string; // inferred
}

export interface ResetPasswordRequest {
    token: string; // or email/otp depending on flow
    newPassword: string;
}
