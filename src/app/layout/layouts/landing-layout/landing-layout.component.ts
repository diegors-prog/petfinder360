import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { LayoutService } from '../../../core/services/layout.service';
import { CommonModule, NgClass } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-landing-layout',
  imports: [
    CommonModule,
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatMenuModule,
    NgClass
  ],
  templateUrl: './landing-layout.component.html',
  styleUrl: './landing-layout.component.scss'
})
export class LandingLayoutComponent {
  themeService = inject(ThemeService);
  layoutService = inject(LayoutService);
  
  mobileMenuOpen = false;
  isMobile = false;
  currentYear = new Date().getFullYear();
  
  constructor() {
    this.layoutService.isMobile$.subscribe(mobile => {
      this.isMobile = mobile;
      if (!mobile) {
        this.mobileMenuOpen = false;
      }
    });
  }
  
  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }
}
