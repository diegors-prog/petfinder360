// services/theme.service.ts
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ThemeType = 'light' | 'dark' | 'system';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private _themeSignal = signal<ThemeType>('system');
  private _isDarkTheme = new BehaviorSubject<boolean>(false);
  
  // Getters públicos
  get theme(): ThemeType {
    return this._themeSignal();
  }
  
  get isDarkTheme$() {
    return this._isDarkTheme.asObservable();
  }
  
  constructor() {
    this.initTheme();
  }
  
  /**
   * Inicializa o tema baseado nas preferências salvas ou do sistema
   */
  private initTheme(): void {
    // Verifica se há um tema salvo no localStorage
    const savedTheme = localStorage.getItem('theme') as ThemeType;
    if (savedTheme) {
      this._themeSignal.set(savedTheme);
      this.applyTheme(savedTheme);
    } else {
      // Se não houver tema salvo, usa a preferência do sistema
      this.applyTheme('light');
    }
  }
  
  /**
   * Alterna entre os temas disponíveis
   */
  toggleTheme(): void {
    const currentTheme = this._themeSignal();
    let newTheme: ThemeType;
    
    switch (currentTheme) {
      case 'light':
        newTheme = 'dark';
        break;
      case 'dark':
        newTheme = 'light';
        break;
      default:
        newTheme = 'light';
    }
    
    this._themeSignal.set(newTheme);
    this.applyTheme(newTheme);
    localStorage.setItem('theme', newTheme);
  }
  
  /**
   * Define um tema específico
   */
  setTheme(theme: ThemeType): void {
    this._themeSignal.set(theme);
    this.applyTheme(theme);
    localStorage.setItem('theme', theme);
  }
  
  /**
   * Aplica o tema definido ou detecta a preferência do sistema
   */
  private applyTheme(theme: ThemeType): void {
    let isDark = false;
    
    if (theme === 'system') {
      // Detecta preferência de tema do sistema
      isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      
      // Adiciona listener para alterações de tema do sistema
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (this._themeSignal() === 'system') {
          this._isDarkTheme.next(e.matches);
          this.updateBodyClass(e.matches);
        }
      });
    } else {
      isDark = theme === 'dark';
    }
    
    this._isDarkTheme.next(isDark);
    this.updateBodyClass(isDark);
  }
  
  /**
   * Atualiza as classes no elemento body
   */
  private updateBodyClass(isDark: boolean): void {
    if (isDark) {
      document.body.classList.add('dark');
      document.body.classList.remove('light');
    } else {
      document.body.classList.add('light');
      document.body.classList.remove('dark');
    }
  }
}