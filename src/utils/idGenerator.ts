// Generate a unique ID
export function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

// Get current date in ISO format
export function getCurrentDate(): string {
  return new Date().toISOString();
}
