// services/layout.service.ts
import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, fromEvent } from 'rxjs';
import { debounceTime, map, distinctUntilChanged } from 'rxjs/operators';

export type LayoutType = 'auth' | 'landing' | 'main';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {
  // Usando signals do Angular 19 para estado reativo
  private _isMobileSignal = signal(false);
  
  // BehaviorSubject para compatibilidade com código mais antigo
  private _isMobile = new BehaviorSubject<boolean>(false);
  private _loading = new BehaviorSubject<boolean>(false);

  // Constantes para rotas
  private ROUTE_CONFIG: Record<string, LayoutType> = {
    '/auth': 'auth',
    '/sign-in': 'auth',
    '/sign-up': 'auth',
    '/login': 'auth',
    '/register': 'auth',
    '/forgot-password': 'auth',
    '/home': 'landing',
  };

  // Getters públicos
  get isMobile$(): Observable<boolean> {
    return this._isMobile.asObservable();
  }

  get loading$(): Observable<boolean> {
    return this._loading.asObservable();
  }

  get isMobileValue(): boolean {
    return this._isMobileSignal();
  }

  constructor() {
    // Configura listener de redimensionamento
    this.setupResizeListener();
  }

  /**
   * Verifica o tamanho atual da tela e atualiza o estado de mobile
   */
  checkScreenSize(): void {
    const isMobile = window.innerWidth < 768; // Breakpoint para mobile
    this._isMobile.next(isMobile);
    this._isMobileSignal.set(isMobile);
  }

  /**
   * Define o estado de carregamento
   */
  setLoading(isLoading: boolean): void {
    this._loading.next(isLoading);
  }

  /**
   * Determina o layout com base na URL atual
   */
  determineLayoutFromUrl(url: string): LayoutType {
    // Extrai o primeiro segmento da rota para comparação
    const firstSegment = '/' + url.split('/')[1];
    
    // Verifica se o segmento está nas configurações de rota
    for (const route in this.ROUTE_CONFIG) {
      if (firstSegment === route || url.startsWith(route)) {
        return this.ROUTE_CONFIG[route];
      }
    }
    
    // Rota padrão se nenhuma correspondência for encontrada
    return 'main';
  }

  /**
   * Configura o listener de redimensionamento para responsividade
   */
  private setupResizeListener(): void {
    fromEvent(window, 'resize')
      .pipe(
        debounceTime(250),
        map(() => window.innerWidth < 768),
        distinctUntilChanged()
      )
      .subscribe(isMobile => {
        this._isMobile.next(isMobile);
        this._isMobileSignal.set(isMobile);
      });
      
    // Configuração inicial
    this.checkScreenSize();
  }
}