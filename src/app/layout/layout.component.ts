import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet, Scroll } from '@angular/router';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LayoutService } from '../core/services/layout.service';
import { filter, Subject, takeUntil } from 'rxjs';
import { ThemeService } from '../core/services/theme.service';
import { LandingLayoutComponent } from './layouts/landing-layout/landing-layout.component';
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule,
    RouterOutlet,
    MatProgressBarModule,
    AuthLayoutComponent,
    LandingLayoutComponent,
    //MainLayoutComponent
  ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LayoutComponent {
  private router = inject(Router);
  private _changeDetectorRef = inject(ChangeDetectorRef);
  private layoutService = inject(LayoutService);
  private themeService = inject(ThemeService);
  private destroy$ = new Subject<void>();

  layout = 'auth';
  isMobile = false;
  isLoading = false;

  ngOnInit(): void {
    // Observar mudanças de rota para determinar o layout apropriado
    this.router.events.pipe(
      filter(event => event instanceof Scroll && event.routerEvent instanceof NavigationEnd),
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.layout = this.layoutService.determineLayoutFromUrl(this.router.url);
      console.log('Layout:', this.layout);
      this._changeDetectorRef.detectChanges();
      this.isLoading = false;
    });

    // Observar status de carregamento
    this.layoutService.loading$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(status => {
      this.isLoading = status;
    });

    // Observar mudanças de tela para responsividade
    this.layoutService.isMobile$.pipe(
      takeUntil(this.destroy$)
    ).subscribe(isMobile => {
      this.isMobile = isMobile;
    });

    // Inicializar detecção de tamanho de tela
    this.layoutService.checkScreenSize();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
