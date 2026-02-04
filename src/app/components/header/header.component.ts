import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, FormsModule, NgIf],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private cartService = inject(CartService);
  private authService = inject(AuthService);
  cartCount = toSignal(this.cartService.cartCount$, { initialValue: 0 });
  user = toSignal(this.authService.user$, { initialValue: null });

  loginEmail = '';
  loginPassword = '';
  loginError = '';

  login(): void {
    this.loginError = '';
    const success = this.authService.login(this.loginEmail, this.loginPassword);
    if (!success) {
      this.loginError = 'Enter an email and password to continue.';
      return;
    }

    this.loginEmail = '';
    this.loginPassword = '';
  }

  logout(): void {
    this.authService.logout();
  }
}
