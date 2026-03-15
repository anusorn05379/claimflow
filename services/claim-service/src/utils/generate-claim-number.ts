export function generateClaimNumber() {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();

  return `CLM-${timestamp}-${random}`;
}