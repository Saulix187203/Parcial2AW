import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthenticationService } from '../../services/authentication.service';
import { UserRegisterResponse } from '../../interfaces/userDto';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthenticationService
  ) {
    this.registerForm = this.formBuilder.group({ // aquí se definen cada campo del formulario
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      password_hash: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  passwordMatchValidator(form: FormGroup) { // función para validar que la contraseña sea igual a la de la confirmación
    const password = form.get('password_hash')?.value;
    const confirmPassword = form.get('confirmPassword')?.value;
    if (password !== confirmPassword) {
      alert('Las contraseñas no coinciden');
      form.get('confirmPassword')?.setErrors({ passwordMismatch: true });
      return;
    } else {
      form.get('confirmPassword')?.setErrors(null);
    }
  }

  /* calculateAge(birthdate: Date): number {// función para calcular la edad en base a la fecha de nacimiento, se puede hacer una función para validar que la edad sea mayor a 18 años, pero por simplicidad se valida que la edad sea mayor a 18 años.
    const today = new Date();
    const birth = new Date(birthdate);

    let age = today.getFullYear() - birth.getFullYear();
    const month = today.getMonth() - birth.getMonth();
    if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  } */
  ngOnInit(): void {

  }
  registerSubmit(): void {// función para enviar el formulario, donde se valida que el formulario sea válido, y se llama al servicio de autenticación para registrar al usuario, si el registro es exitoso se redirige al login, si el registro no es exitoso se muestra un mensaje de error.
    if (this.registerForm.valid) {
      const newUser = this.registerForm.value;
      this.passwordMatchValidator(this.registerForm);
      this.authService.register(newUser).subscribe({
        next: (entry: UserRegisterResponse) => {
          console.log('Registro response', entry);
          // Intentar navegar y registrar el resultado para diagnóstico
          this.router.navigate(['/login']).then(navigated => {
            console.log('router.navigate navigated=', navigated);
            if (navigated) {
              // navegación exitosa
              // (no bloquear con alert antes de navegar)
              // mostramos un breve confirm
              alert('Registro exitoso');
            } else {
              console.warn('Navegación a /login no ocurrió');
              alert('Registro completado, pero no se pudo navegar automáticamente. Por favor ve a /login');
            }
          }).catch(navErr => {
            console.error('Error durante navegación', navErr);
            alert('Registro completado, pero ocurrió un error al intentar navegar: ' + (navErr?.message || navErr));
          });
        },
        error: (err) => {
          console.error('Error registrando usuario', err);
          if (err?.status === 409) {
            alert('El nombre de usuario ya existe');
          } else {
            alert('Error al registrar: ' + (err?.message || err?.statusText || 'Desconocido'));
          }
        }
      });
    }
  }
}