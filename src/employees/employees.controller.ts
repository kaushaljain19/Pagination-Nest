import { Controller, Get, Query } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { QueryParamsDto } from './dto/query-params.dto';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly employeesService: EmployeesService) {}

  // query is basically an object that holds all the query parameters sent by user 
// for example if user sends request like /employees?start=5&duration=10&page=2&pageSize=20
// then query will be { start: 5, duration: 10, page: 2, pageSize: 20 }
  @Get()
  getEmployees(@Query() query: QueryParamsDto) {
    return this.employeesService.getEmployees(query);
  }
}
