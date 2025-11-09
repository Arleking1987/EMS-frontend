import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { EmployeesComponent } from './features/employee/employees/employees.component';

export const routes: Routes = [
  { path: '', component: LoginComponent }, // login como inicio
  { path: 'employees', component: EmployeesComponent },
  { path: '**', redirectTo: '' }
];
