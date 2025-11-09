import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { FormsModule } from '@angular/forms';
import { MessageService, ConfirmationService  } from 'primeng/api';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { Employee, EmployeeService } from '../../../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [CommonModule, TableModule, ButtonModule, DialogModule, FormsModule, MessageModule, ToastModule, ConfirmDialogModule],
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.scss'],
  providers: [MessageService, ConfirmationService],
})
export class EmployeesComponent implements OnInit {
  employees: Employee[] = [];
  loading = false;
  totalRecords: number = 0;
  first = 0;
  displayAddEmployeeDialog = false;
  displayUpdateEmployeeDialog = false;
  newEmployee: Partial<Employee> = {
    fullName: '',
    hireDate: '',
    position: '',
    salary: 0,
    department: '',
  };
  selectedEmployee: Partial<Employee> = {
    fullName: '',
    hireDate: '',
    position: '',
    salary: 0,
    department: '',
  };

  private employeeService = inject(EmployeeService);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.loading = true;
    this.employeeService.getAll().subscribe({
      next: (data) => {
        this.employees = data;
        this.totalRecords = data.length;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  onPageChange(event: any) {
    this.first = event.first;
    console.log(
      `Página cambiada. Nuevo índice de primer registro: ${this.first}`
    );
  }

  showAddEmployeeDialog() {
    this.displayAddEmployeeDialog = true;
  }

  saveNewEmployee() {
    if (this.isFormValid()) {
      console.log('Formulario válido, procediendo a guardar el empleado.');
      const employeeToSave: Employee = {
        ...this.newEmployee,
        employeeID: 0, // Placeholder ID, backend should generate the actual ID
        updatedAt: null,
        createdAt: new Date().toISOString(),
      } as Employee;

      console.log('Nuevo empleado guardado:', employeeToSave);
      this.employeeService.create(employeeToSave).subscribe({
        next: () => {
          this.loadEmployees();
          this.displayAddEmployeeDialog = false;
          this.resetForm();
          this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Empleado guardado exitosamente.',
          });
        },
        error: (err: any) => {
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo guardar el empleado.',
          });
        },
      });
    } else {
      this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'Todos los campos son requeridos.',
          });
    }
  }

  isFormValid(): boolean {
    return (
      this.newEmployee.fullName?.trim() !== '' &&
      this.newEmployee.hireDate?.trim() !== '' &&
      this.newEmployee.position?.trim() !== '' &&
      this.newEmployee.salary! > 0 &&
      this.newEmployee.department?.trim() !== ''
    );
  }

  resetForm() {
    this.newEmployee = {
      fullName: '',
      hireDate: '',
      position: '',
      salary: 0,
      department: '',
    };
  }

  onUpdate(employee: Employee) {
    this.selectedEmployee = { 
      ...employee,
      hireDate: new Date(employee.hireDate).toISOString().split('T')[0] // Formatear la fecha para el input de tipo date
    };
    this.displayUpdateEmployeeDialog = true;
  }

  updateEmployee() {
    if (this.isUpdateFormValid()) {
      const updatedEmployee: Employee = {
        ...this.selectedEmployee,
        updatedAt: new Date().toISOString(),
      } as Employee;

      this.employeeService.update(updatedEmployee.employeeID, updatedEmployee).subscribe({
        next: () => {
          this.loadEmployees();
          this.displayUpdateEmployeeDialog = false;
          this.messageService.add({
            severity: 'success',
            summary: 'Actualizado',
            detail: 'Empleado actualizado correctamente.',
          });
        },
        error: (err) => {
          console.error('Error al actualizar el empleado:', err);
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: 'No se pudo actualizar el empleado.',
          });
        },
      });
    } else {
      this.messageService.add({
        severity: 'error',
        summary: 'Error',
        detail: 'Todos los campos son requeridos.',
      });
                console.log(this.selectedEmployee);
    }
  }

  isUpdateFormValid(): boolean {
    return (
      this.selectedEmployee.fullName?.trim() !== '' &&
      this.selectedEmployee.hireDate?.trim() !== '' &&
      this.selectedEmployee.position?.trim() !== '' &&
      this.selectedEmployee.salary! > 0 &&
      this.selectedEmployee.department?.trim() !== ''
    );
  }

  onDelete(employee: Employee) {
    this.confirmationService.confirm({
      message: `¿Seguro que deseas eliminar a ${employee.fullName}?`,
      header: 'Confirmar eliminación',
      icon: 'pi pi-exclamation-triangle',
      acceptLabel: 'Sí',
      rejectLabel: 'No',
      acceptButtonStyleClass: 'p-button-danger',
      accept: () => {
        this.employeeService.delete(employee.employeeID).subscribe({
          next: () => {
            this.loadEmployees();
            this.messageService.add({
              severity: 'success',
              summary: 'Eliminado',
              detail: 'Empleado eliminado correctamente',
            });
          },
          error: (err) => {
            console.error('Error al eliminar el empleado:', err);
            this.messageService.add({
              severity: 'error',
              summary: 'Error',
              detail: 'No se pudo eliminar el empleado.',
            });
          },
        });
      },
      reject: () => {
        this.messageService.add({ severity: 'info', summary: 'Cancelado', detail: 'Operación cancelada' });
      }
    });
  }

  navigateToLogin() {
    // Redirigir al usuario a la página de login
    window.location.href = '/login';
  }
}
