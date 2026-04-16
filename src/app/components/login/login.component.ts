// aqui ya solo va la logica del componente
import { Component, Inject, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/authentication.service';
import { UserLoginDto } from '../../interfaces/userDto';
import { error } from 'console';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    @Inject(AuthenticationService) private authService: AuthenticationService
  ) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
  }

  loginSubmit(): void {
    if (this.loginForm.valid) {
      const credentials = this.loginForm.value;
      // Aquí va la lógica para enviar las credenciales al servicio de autenticación
      this.authService.login(credentials).subscribe((entry: UserLoginDto) => {
        if (entry) {
          alert('Login exitoso');
          this.router.navigate(['/dashboard']);
        } else {
          alert('Credenciales inválidas');
        }
      });
    }
  }
}
