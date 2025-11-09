// src/app/auth/login/login.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

import { AuthService } from '../../services/auth.service';
import { TokenService } from '../../services/token.service';
import { Router } from '@angular/router';
import { catchError, finalize, tap, throwError } from 'rxjs';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    InputTextModule,
    PasswordModule,
    ButtonModule,
    CardModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;
  loading = false;
  errorMessage?: string;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMessage = undefined;

    const { username, password } = this.loginForm.value;

    this.authService.login({ username, password }).pipe(
      tap(res => {
        if (!res?.token) {
          throw new Error('No token in response');
        }
        // guardar token
        this.tokenService.setToken(res.token);
      }),
      finalize(() => this.loading = false),
      catchError(err => {
        // maneja errores legibles al usuario
        console.error('Login error', err);
        this.errorMessage = err?.error?.message || 'Usuario o contraseña incorrectos';
        return throwError(() => err);
      })
    ).subscribe({
      next: () => {
        // redirige al dashboard o ruta principal
        this.router.navigate(['/employees']); // ajusta según tus rutas
      },
      error: () => {
        // ya seteamos errorMessage en catchError
      }
    });
  }
}
