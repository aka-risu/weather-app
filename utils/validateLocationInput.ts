export function validateLocationInput(location: string): string | null {
  if (!location || !location.trim()) {
    return 'Location cannot be empty.';
  }
  if (/[^a-zA-Z\s,]/.test(location)) {
    return 'Location can only contain letters, spaces, and commas.';
  }
  if (location.length < 2) {
    return 'Location name is too short.';
  }
  return null;
}
