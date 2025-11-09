import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EMPLOYEE_ROUTES } from './employee.routes';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(EMPLOYEE_ROUTES)
  ]
})
export class EmployeeModule { }