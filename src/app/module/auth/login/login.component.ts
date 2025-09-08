import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from 'src/app/core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  form!: FormGroup;
  loading = false;
  error = '';

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) { }

  ngOnInit() {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  async submit() {
    if (this.form.invalid) return;
    this.loading = true;
    try {
      await this.auth.login(this.form.value.email, this.form.value.password);
      this.router.navigate(['/dashboard']);
    } catch (e: any) {
      this.error = 'Login failed';
    } finally {
      this.loading = false;
    }
  }
  get email() {
    return this.form.get('email');
  }

  get password() {
    return this.form.get('password');
  }

}
