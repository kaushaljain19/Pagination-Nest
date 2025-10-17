import { Injectable } from '@nestjs/common';
import { Employee } from './interfaces/employee.interface';
import { EMPLOYEES_DATA } from './data/employees.data';
import { QueryParamsDto } from './dto/query-params.dto';
import { addDays, subDays, parseISO, isAfter, isBefore } from 'date-fns';

@Injectable()
export class EmployeesService {

    // If user does not provide start and duration , so we can get earliest and latest date from dataset
    // with the help of this function
  private getEarliestAndLatestDates() {
    const dates = EMPLOYEES_DATA.map(e => new Date(e.createdDate));
    return {
      earliest: new Date(Math.min(...dates.map(d => d.getTime()))),
      latest: new Date(Math.max(...dates.map(d => d.getTime())))
    };
  }

  // Filter employees whose createdDate lies between this startDate and endDate.
  private filterByDateRange(start?: number, duration?: number): Employee[] {
    const { earliest, latest } = this.getEarliestAndLatestDates();
    const today = new Date();

    const startDate = start ? subDays(today, start) : earliest;
    const endDate = duration ? addDays(startDate, duration) : latest;

    return EMPLOYEES_DATA.filter(emp => {
      const empDate = parseISO(emp.createdDate);
      return isAfter(empDate, startDate) && isBefore(empDate, endDate);
    });
  }

  // this function will return paginated data along with pagination metadata
  // this function is filtering data based on page and pageSize

  private paginate(data: Employee[], page: number, pageSize: number) {
    const totalRecords = data.length;
    const totalPages = Math.ceil(totalRecords / pageSize) || 1;
    const offset = (page - 1) * pageSize;
    const paginated = data.slice(offset, offset + pageSize);

    return {
      data: paginated,
      pagination: {
        totalRecords,
        totalPages,
        currentPage: page,
        pageSize,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1
      }
    };
  }

  getEmployees(query: QueryParamsDto) {
    const { start, duration, page = 1, pageSize = 10 } = query;
    const filtered = this.filterByDateRange(start, duration);
    return this.paginate(filtered, page, pageSize);
  }
}
