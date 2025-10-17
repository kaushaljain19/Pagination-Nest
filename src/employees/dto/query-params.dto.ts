export class QueryParamsDto {
  start?: number;      // days before today, optional
  duration?: number;   // days window length, optional
  page?: number = 1;   // default: 1
  pageSize?: number = 10; // default: 10
}
