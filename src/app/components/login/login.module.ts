// en module se hace la declaracion de los componentes, servicios, etc. 
// que se van a usar en el proyecto, y se importan los modulos necesarios 
// para el funcionamiento del proyecto. 
// Donde se organiza todo lo que se va a usar en el proyecto.
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login.component';
import { RegisterComponent } from './register.component'; // se espera una decalración 
import { ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatRadioModule } from '@angular/material/radio';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDividerModule } from '@angular/material/divider';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
 
@NgModule({
  declarations: [
    LoginComponent,
    RegisterComponent
  ],
  imports: [// aqui se importan los modulos necesarios para el funcionamiento del proyecto, 
            // como FormsModule, ReactiveFormsModule, etc.
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatDividerModule,
    MatInputModule,
    MatButtonModule,
    MatRadioModule,
    MatDatepickerModule
  ],
  exports: [// aqui se exportan los componentes, servicios, etc. que se van a usar en el proyecto,
            // para que puedan ser usados en otros modulos, como AppModule, etc.
    LoginComponent,
    RegisterComponent
  ]
})
export class LoginModule { }
