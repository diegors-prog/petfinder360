// services/theme.service.ts
import { computed, effect, Injectable, signal } from '@angular/core';

export type ThemeType = 'light' | 'dark' | 'system';

export interface AppTheme {
    name: ThemeType;
    icon: string;
  }

@Injectable({
providedIn: 'root'
})
export class ThemeService {
    public appTheme = signal<'light' | 'dark' | 'system'>('system');
    private prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

    public themes: AppTheme[] = [
        { name: 'light', icon: 'light_mode' },
        { name: 'dark', icon: 'dark_mode' },
        { name: 'system', icon: 'desktop_windows' },
    ];

    selectedTheme = computed(() =>
        this.themes.find((t) => t.name === this.appTheme())
    );

    isDarkMode = computed(() => {
        const theme = this.appTheme();
        if (theme === 'dark') return true;
        if (theme === 'light') return false;
        return this.prefersDarkScheme.matches;
    });

    getThemes() {
        return this.themes;
    }

    setTheme(theme: 'light' | 'dark' | 'system') {
        this.appTheme.set(theme);
        localStorage.setItem('app-theme', theme);
    }

    constructor() {
        // Recuperar tema salvo
        const savedTheme = localStorage.getItem('app-theme') as 'light' | 'dark' | 'system' | null;
        if (savedTheme) {
            this.appTheme.set(savedTheme);
        }
        
        // Observar mudanças de preferência do sistema
        this.prefersDarkScheme.addEventListener('change', () => {
            if (this.appTheme() === 'system') {
            this.updateThemeClasses();
            }
        });

        // Aplicar o tema inicial e configurar effect para mudanças
        effect(() => {
            this.updateThemeClasses();
        });
    }

    private updateThemeClasses() {
        const isDark = this.isDarkMode();
        const html = document.documentElement;
        
        // Adicionar/remover classes para estilos
        if (isDark) {
            html.classList.add('dark-mode');
            html.classList.add('dark'); // Para compatibilidade com TailwindCSS
        } else {
            html.classList.remove('dark-mode');
            html.classList.remove('dark');
        }
    }
}