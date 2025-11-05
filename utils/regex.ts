export const isEmail = (value: string) => {
  // Very basic email pattern
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};
