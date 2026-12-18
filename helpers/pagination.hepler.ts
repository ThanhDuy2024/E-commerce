export const funcPagination = (totalItems: number, limit: number, page: number) => {
  const totalPages: number = Math.ceil(totalItems / limit);
  if(page < 1 || page > totalPages) {
    page = 1;
  };

  const skip = (page - 1) * limit;

  return {
    skip,
    totalPages
  }
}