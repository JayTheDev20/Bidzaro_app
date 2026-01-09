import { z } from 'zod';
import { APP_CONSTANTS } from '@/constants';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(APP_CONSTANTS.MIN_PASSWORD_LENGTH, `Password must be at least ${APP_CONSTANTS.MIN_PASSWORD_LENGTH} characters`),
});

export const registerSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string()
    .min(APP_CONSTANTS.MIN_PASSWORD_LENGTH, `Password must be at least ${APP_CONSTANTS.MIN_PASSWORD_LENGTH} characters`)
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
  phone: z.string().regex(/^[0-9]{10}$/, 'Phone number must be 10 digits'),
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  referralCode: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const otpSchema = z.object({
  otp: z.string().length(APP_CONSTANTS.OTP_LENGTH, `OTP must be ${APP_CONSTANTS.OTP_LENGTH} digits`),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email address'),
});

export const resetPasswordSchema = z.object({
  otp: z.string().length(APP_CONSTANTS.OTP_LENGTH, `OTP must be ${APP_CONSTANTS.OTP_LENGTH} digits`),
  newPassword: z.string()
    .min(APP_CONSTANTS.MIN_PASSWORD_LENGTH, `Password must be at least ${APP_CONSTANTS.MIN_PASSWORD_LENGTH} characters`)
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
  confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type OTPFormData = z.infer<typeof otpSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordFormData = z.infer<typeof resetPasswordSchema>;
