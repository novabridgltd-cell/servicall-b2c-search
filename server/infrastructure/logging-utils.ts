export function maskSensitive(obj: any, fields = ['apiKey', 'secret', 'token']): any {
  const masked = JSON.parse(JSON.stringify(obj));
  fields.forEach(field => {
    if (masked[field] && typeof masked[field] === 'string') {
      const val = masked[field];
      masked[field] = val.length > 8 
        ? `${val.slice(0,4)}...${val.slice(-4)}`
        : '***';
    }
  });
  return masked;
}
