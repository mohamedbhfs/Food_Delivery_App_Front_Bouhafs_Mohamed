export function isValidNotification(data: any): data is {Title:string,CreatedAt:string,IsRead:string} {
  return (
    data &&
    typeof data.Title === 'string' &&
    typeof data.CreatedAt === 'string' &&
    typeof data.IsRead === 'string'
  );
}
