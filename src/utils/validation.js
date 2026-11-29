export const required = value => String(value ?? '').trim().length > 0;
export const validPhone = value => /^[+\d][\d\s()-]{7,18}$/.test(String(value ?? '').trim());
export const validEmail = value => !value || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
