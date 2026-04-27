export function generateFingerprint(fileName: string, size: number): string {
  // Simulate deterministic hashing based on filename and size
  const input = `${fileName}_${size}`;
  let hash = 0;
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }
  
  // Create a fake 64 character hex string based on the hash
  const hexHash = Math.abs(hash).toString(16).padStart(8, '0');
  const fake64Hex = hexHash.repeat(8);
  
  return `pdhash_${fake64Hex}`;
}
