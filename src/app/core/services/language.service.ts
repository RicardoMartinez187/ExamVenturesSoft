import { Injectable, signal, computed } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface LanguageOption {
  code: string;
  name: string;
  flag: string;
  nativeName: string;
}

export interface TranslationKeys {
  // Header
  'header.brand': string;
  'header.login': string;
  'header.linkCard': string;
  'header.language.aria': string;
  
  // Login Modal
  'modal.login.title': string;
  'modal.login.submit': string;
  'modal.login.loading': string;
  
  // Card Modal
  'modal.card.title': string;
  'modal.card.cardNumber': string;
  'modal.card.expiryDate': string;
  'modal.card.cvv': string;
  'modal.card.toggleCvv': string;
  'modal.card.cancel': string;
  'modal.card.linkCard': string;
  'modal.card.linking': string;
  'modal.card.errors.cardNumberRequired': string;
  'modal.card.errors.cardNumberInvalid': string;
  'modal.card.errors.expiryRequired': string;
  'modal.card.errors.expiryInvalid': string;
  'modal.card.errors.cvvRequired': string;
  'modal.card.errors.cvvInvalid': string;
  
  // Forms
  'form.email.label': string;
  'form.password.label': string;
  'form.cardNumber.label': string;
  'form.expiryDate.label': string;
  'form.cvv.label': string;
  
  // Validation
  'validation.email.required': string;
  'validation.email.invalid': string;
  'validation.password.required': string;
  'validation.password.minlength': string;
  'validation.cardNumber.required': string;
  'validation.cardNumber.invalid': string;
  'validation.expiry.required': string;
  'validation.expiry.invalid': string;
  'validation.cvv.required': string;
  'validation.cvv.invalid': string;
  
  // Password Toggle
  'password.show': string;
  'password.hide': string;
  
  // Table
  'table.hero.start': string;
  'table.hero.highlight': string;
  'table.hero.end': string;
  'table.column.noCard': string;
  'table.column.withCard': string;
  'table.mobile.noCard': string;
  'table.mobile.withCard': string;
  
  // Table Benefits
  'table.benefit.instantCoupons': string;
  'table.benefit.visaSavingsEdge': string;
  'table.benefit.cashBackTracking': string;
  'table.benefit.merchantLocation': string;
  'table.benefit.cashbackOffers': string;
  
  // Table Status
  'table.status.available': string;
  'table.status.notAvailable': string;
  
  // Common
  'common.close': string;
  'common.toggleViewMode': string;
  
  // Menu
  'menu.title': string;
  'menu.home': string;
  'menu.categories': string;
  'menu.rewards': string;
  'menu.offers': string;
  'menu.profile': string;
  'menu.loading': string;
  'menu.error': string;
  'menu.retry': string;
  
  // Menu Categories (from API)
  'menu.featured': string;
  'menu.restaurants': string;
  'menu.travel': string;
  'menu.fuel': string;
  'menu.services': string;
  'menu.entertainment': string;
  'menu.shopping': string;
  'menu.electronics': string;
  'menu.software': string;
  'menu.healthBeauty': string;
  'menu.officeSupplies': string;
  'menu.automotive': string;
  
  // Brand
  'brand.title': string;
  'brand.subtitle': string;
  'brand.featuredCoupons': string;
  'brand.sortBy.label': string;
  'brand.sortBy.name': string;
  'brand.sortBy.description': string;
  'brand.sortOrder.asc': string;
  'brand.sortOrder.desc': string;
  'brand.instantCoupon.text': string;
  'brand.instantCoupon.badge': string;
  'brand.getCoupon': string;
  'brand.viewToggle.mosaic': string;
  'brand.viewToggle.gallery': string;
  'brand.viewToggle.label': string;
  'brand.showMore': string;
  'brand.showLess': string;
  'brand.loading': string;
  'brand.error': string;
  'brand.retry': string;
  'brand.imageUnavailable': string;

  // Detail
  'detail.title': string;
  'detail.featuredCoupons': string;
  'detail.linkYourCard': string;
  'detail.errorLoadingBrands': string;
  'detail.retry': string;

  // Footer
  'footer.brandName': string;
  'footer.brandDescription': string;
  'footer.selectLanguage': string;
  'footer.english': string;
  'footer.spanish': string;
  'footer.company': string;
  'footer.aboutUs': string;
  'footer.careers': string;
  'footer.press': string;
  'footer.blog': string;
  'footer.support': string;
  'footer.helpCenter': string;
  'footer.contactUs': string;
  'footer.faq': string;
  'footer.customerService': string;
  'footer.products': string;
  'footer.cashback': string;
  'footer.instantCoupons': string;
  'footer.rewards': string;
  'footer.partnerships': string;
  'footer.legal': string;
  'footer.privacyPolicy': string;
  'footer.termsOfService': string;
  'footer.cookiePolicy': string;
  'footer.gdpr': string;
  'footer.followUs': string;
  'footer.facebook': string;
  'footer.twitter': string;
  'footer.instagram': string;
  'footer.linkedin': string;
  'footer.youtube': string;
  'footer.allRightsReserved': string;
  'footer.version': string;
}

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private currentLanguageSubject = new BehaviorSubject<string>('en');
  public currentLanguage$ = this.currentLanguageSubject.asObservable();
  
  // Signal for reactive updates
  public currentLanguageSignal = signal<string>('en');
  
  public availableLanguages: LanguageOption[] = [
    {
      code: 'en',
      name: 'English',
      nativeName: 'English',
      flag: '🇺🇸'
    },
    {
      code: 'es',
      name: 'Español',
      nativeName: 'Español',
      flag: '🇪🇸'
    }
  ];

  // Translations object
  private translations: Record<string, Partial<TranslationKeys>> = {
    'en': {
      // Header
      'header.brand': 'VenturesCard',
      'header.login': 'LOG IN',
      'header.linkCard': 'LINK YOUR CARD',
      'header.language.aria': 'Change language. Current language',
      
      // Login Modal
      'modal.login.title': 'Login',
      'modal.login.submit': 'Login',
      'modal.login.loading': 'Loading...',

      // Card Modal
      'modal.card.title': 'Link Your Card',
      'modal.card.cardNumber': 'Card Number',
      'modal.card.expiryDate': 'Expiry Date',
      'modal.card.cvv': 'CVV',
      'modal.card.toggleCvv': 'Toggle CVV visibility',
      'modal.card.cancel': 'Cancel',
      'modal.card.linkCard': 'Link Card',
      'modal.card.linking': 'Linking...',
      'modal.card.errors.cardNumberRequired': 'Card number is required',
      'modal.card.errors.cardNumberInvalid': 'Please enter a valid card number',
      'modal.card.errors.expiryRequired': 'Expiry date is required',
      'modal.card.errors.expiryInvalid': 'Please enter a valid expiry date (MM/YY)',
      'modal.card.errors.cvvRequired': 'CVV is required',
      'modal.card.errors.cvvInvalid': 'Please enter a valid CVV',
      
      // Forms
      'form.email.label': 'Email',
      'form.password.label': 'Password',
      'form.cardNumber.label': 'Card Number',
      'form.expiryDate.label': 'Exp. Date',
      'form.cvv.label': 'CVV',
      
      // Validation
      'validation.email.required': 'Email is required',
      'validation.email.invalid': 'Invalid email',
      'validation.password.required': 'Password is required',
      'validation.password.minlength': 'Minimum 6 characters',
      'validation.cardNumber.required': 'Card number is required',
      'validation.cardNumber.invalid': 'Invalid card number',
      'validation.expiry.required': 'Expiry date required',
      'validation.expiry.invalid': 'Format MM/YY',
      'validation.cvv.required': 'CVV required',
      'validation.cvv.invalid': 'Invalid CVV',
      
      // Password Toggle
      'password.show': '●●●',
      'password.hide': 'ABC',
      
      // Table
      'table.hero.start': 'Link your business card to ',
      'table.hero.highlight': 'unlock cashback',
      'table.hero.end': ' offers',
      'table.column.noCard': 'No card linking required',
      'table.column.withCard': 'Link your card to get',
      'table.mobile.noCard': 'Without linking card:',
      'table.mobile.withCard': 'With linked card:',
      
      // Table Benefits
      'table.benefit.instantCoupons': 'Instant Coupons',
      'table.benefit.visaSavingsEdge': 'Full access to visa Savings Edge Benefits',
      'table.benefit.cashBackTracking': 'Cash Back tracking',
      'table.benefit.merchantLocation': 'Merchant location search',
      'table.benefit.cashbackOffers': 'Cashback offers',
      
      // Table Status
      'table.status.available': 'Available',
      'table.status.notAvailable': 'Not Available',
      
      // Common
      'common.close': 'Close modal',
      'common.toggleViewMode': 'Toggle view mode',
      
      // Menu
      'menu.title': 'Navigation',
      'menu.home': 'Home',
      'menu.categories': 'Categories',
      'menu.rewards': 'Rewards',
      'menu.offers': 'Offers',
      'menu.profile': 'Profile',
      'menu.loading': 'Loading...',
      'menu.error': 'Error loading menu',
      'menu.retry': 'Retry',
      
      // Menu Categories (from API)
      'menu.featured': 'Featured',
      'menu.restaurants': 'Restaurants',
      'menu.travel': 'Travel',
      'menu.fuel': 'Fuel',
      'menu.services': 'Services',
      'menu.entertainment': 'Entertainment',
      'menu.shopping': 'Shopping',
      'menu.electronics': 'Electronics',
      'menu.software': 'Software',
      'menu.healthBeauty': 'Health & Beauty',
      'menu.officeSupplies': 'Office Supplies',
      'menu.automotive': 'Automotive',
      
      // Brand
      'brand.title': 'Explore Instant Coupons',
      'brand.featuredCoupons': 'Featured Instant Coupons',
      'brand.sortBy.label': 'Sort By',
      'brand.sortBy.name': 'Name',
      'brand.sortBy.description': 'Description',
      'brand.sortOrder.asc': 'Ascending',
      'brand.sortOrder.desc': 'Descending',
      'brand.instantCoupon.text': 'Instant Coupon',
      'brand.instantCoupon.badge': 'Get Instant Coupon',
      'brand.getCoupon': 'Get Coupon',
      'brand.viewToggle.mosaic': 'Mosaic',
      'brand.viewToggle.gallery': 'Gallery',
      'brand.viewToggle.label': 'Toggle view mode',
      'brand.showMore': 'More Instant Coupons',
      'brand.showLess': 'Less Instant Coupons',
      'brand.loading': 'Loading...',
      'brand.error': 'Error loading categories',
      'brand.retry': 'Retry',
      'brand.imageUnavailable': 'Image not available',

      // Detail
      'detail.title': 'Unlock the full power of',
      'detail.featuredCoupons': 'Featured Instant Coupons',
      'detail.linkYourCard': 'LINK YOUR CARD',
      'detail.errorLoadingBrands': 'Error loading featured brands',
      'detail.retry': 'Retry',

      // Footer
      'footer.brandName': 'cards',
      'footer.brandDescription': 'Your trusted partner for cashback rewards and instant savings. Discover amazing deals from top brands.',
      'footer.selectLanguage': 'Select Language',
      'footer.english': 'English',
      'footer.spanish': 'Spanish',
      'footer.company': 'Company',
      'footer.aboutUs': 'About Us',
      'footer.careers': 'Careers',
      'footer.press': 'Press',
      'footer.blog': 'Blog',
      'footer.support': 'Support',
      'footer.helpCenter': 'Help Center',
      'footer.contactUs': 'Contact Us',
      'footer.faq': 'FAQ',
      'footer.customerService': 'Customer Service',
      'footer.products': 'Products',
      'footer.cashback': 'Cashback',
      'footer.instantCoupons': 'Instant Coupons',
      'footer.rewards': 'Rewards',
      'footer.partnerships': 'Partnerships',
      'footer.legal': 'Legal',
      'footer.privacyPolicy': 'Privacy Policy',
      'footer.termsOfService': 'Terms of Service',
      'footer.cookiePolicy': 'Cookie Policy',
      'footer.gdpr': 'GDPR',
      'footer.followUs': 'Follow Us',
      'footer.facebook': 'Facebook',
      'footer.twitter': 'Twitter',
      'footer.instagram': 'Instagram',
      'footer.linkedin': 'LinkedIn',
      'footer.youtube': 'YouTube',
      'footer.allRightsReserved': 'All rights reserved',
      'footer.version': 'v1.0.0'
    },
    'es': {
      // Header
      'header.brand': 'VenturesCard',
      'header.login': 'INICIAR SESIÓN',
      'header.linkCard': 'VINCULAR TARJETA',
      'header.language.aria': 'Cambiar idioma. Idioma actual',
      
      // Login Modal
      'modal.login.title': 'Iniciar Sesión',
      'modal.login.submit': 'Iniciar Sesión',
      'modal.login.loading': 'Cargando...',
      
      // Card Modal
      'modal.card.title': 'Vincular Tarjeta',
      'modal.card.cardNumber': 'Número de Tarjeta',
      'modal.card.expiryDate': 'Fecha de Vencimiento',
      'modal.card.cvv': 'CVV',
      'modal.card.toggleCvv': 'Alternar visibilidad del CVV',
      'modal.card.cancel': 'Cancelar',
      'modal.card.linkCard': 'Vincular Tarjeta',
      'modal.card.linking': 'Vinculando...',
      'modal.card.errors.cardNumberRequired': 'El número de tarjeta es requerido',
      'modal.card.errors.cardNumberInvalid': 'Por favor ingrese un número de tarjeta válido',
      'modal.card.errors.expiryRequired': 'La fecha de vencimiento es requerida',
      'modal.card.errors.expiryInvalid': 'Por favor ingrese una fecha válida (MM/AA)',
      'modal.card.errors.cvvRequired': 'El CVV es requerido',
      'modal.card.errors.cvvInvalid': 'Por favor ingrese un CVV válido',
      
      // Forms
      'form.email.label': 'Correo Electrónico',
      'form.password.label': 'Contraseña',
      'form.cardNumber.label': 'Número de Tarjeta',
      'form.expiryDate.label': 'Fecha Exp.',
      'form.cvv.label': 'CVV',
      
      // Validation
      'validation.email.required': 'Email es requerido',
      'validation.email.invalid': 'Email inválido',
      'validation.password.required': 'Contraseña es requerida',
      'validation.password.minlength': 'Mínimo 6 caracteres',
      'validation.cardNumber.required': 'Número de tarjeta es requerido',
      'validation.cardNumber.invalid': 'Número de tarjeta inválido',
      'validation.expiry.required': 'Fecha requerida',
      'validation.expiry.invalid': 'Formato MM/AA',
      'validation.cvv.required': 'CVV requerido',
      'validation.cvv.invalid': 'CVV inválido',
      
      // Password Toggle
      'password.show': '●●●',
      'password.hide': 'ABC',
      
      // Table
      'table.hero.start': 'Vincula tu tarjeta empresarial para ',
      'table.hero.highlight': 'desbloquear ofertas',
      'table.hero.end': ' de cashback',
      'table.column.noCard': 'Sin vincular tarjeta',
      'table.column.withCard': 'Vincula tu tarjeta para obtener',
      'table.mobile.noCard': 'Sin vincular tarjeta:',
      'table.mobile.withCard': 'Con tarjeta vinculada:',
      
      // Table Benefits
      'table.benefit.instantCoupons': 'Cupones Instantáneos',
      'table.benefit.visaSavingsEdge': 'Acceso completo a beneficios Visa Savings Edge',
      'table.benefit.cashBackTracking': 'Seguimiento de Cash Back',
      'table.benefit.merchantLocation': 'Búsqueda de ubicación de comercios',
      'table.benefit.cashbackOffers': 'Ofertas de cashback',
      
      // Table Status
      'table.status.available': 'Disponible',
      'table.status.notAvailable': 'No Disponible',
      
      // Common
      'common.close': 'Cerrar modal',
      'common.toggleViewMode': 'Alternar modo de vista',
      
      // Menu
      'menu.title': 'Navegación',
      'menu.home': 'Inicio',
      'menu.categories': 'Categorías',
      'menu.rewards': 'Recompensas',
      'menu.offers': 'Ofertas',
      'menu.profile': 'Perfil',
      'menu.loading': 'Cargando...',
      'menu.error': 'Error cargando menú',
      'menu.retry': 'Reintentar',
      
      // Menu Categories (from API)
      'menu.featured': 'Destacados',
      'menu.restaurants': 'Restaurantes',
      'menu.travel': 'Viajes',
      'menu.fuel': 'Combustible',
      'menu.services': 'Servicios',
      'menu.entertainment': 'Entretenimiento',
      'menu.shopping': 'Compras',
      'menu.electronics': 'Electrónicos',
      'menu.software': 'Software',
      'menu.healthBeauty': 'Salud y Belleza',
      'menu.officeSupplies': 'Suministros de Oficina',
      'menu.automotive': 'Automotriz',
      
      // Brand
      'brand.title': 'Explorar Cupones Instantáneos',
      'brand.subtitle': 'Descubre ofertas increíbles y devoluciones de dinero',
      'brand.featuredCoupons': 'Cupones Instantáneos Destacados',
      'brand.sortBy.label': 'Ordenar Por',
      'brand.sortBy.name': 'Nombre',
      'brand.sortBy.description': 'Descripción',
      'brand.sortOrder.asc': 'Ascendente',
      'brand.sortOrder.desc': 'Descendente',
      'brand.instantCoupon.text': 'Cupón Instantáneo',
      'brand.instantCoupon.badge': 'Obtener Cupón Instantáneo',
      'brand.getCoupon': 'Obtener Cupón',
      'brand.viewToggle.mosaic': 'Mosaico',
      'brand.viewToggle.gallery': 'Galería',
      'brand.viewToggle.label': 'Alternar modo de vista',
      'brand.showMore': 'Más Cupones Instantáneos',
      'brand.showLess': 'Mostrar Menos',
      'brand.loading': 'Cargando...',
      'brand.error': 'Error cargando categorías',
      'brand.retry': 'Reintentar',
      'brand.imageUnavailable': 'Imagen no disponible',

      // Detail
      'detail.title': 'Desbloquea todo el poder de',
      'detail.featuredCoupons': 'Cupones Instantáneos Destacados',
      'detail.linkYourCard': 'VINCULAR TU TARJETA',
      'detail.errorLoadingBrands': 'Error cargando marcas destacadas',
      'detail.retry': 'Reintentar',

      // Footer
      'footer.brandName': 'cards',
      'footer.brandDescription': 'Tu socio de confianza para recompensas de cashback y ahorros instantáneos. Descubre ofertas increíbles de las mejores marcas.',
      'footer.selectLanguage': 'Seleccionar Idioma',
      'footer.english': 'Inglés',
      'footer.spanish': 'Español',
      'footer.company': 'Empresa',
      'footer.aboutUs': 'Acerca de Nosotros',
      'footer.careers': 'Carreras',
      'footer.press': 'Prensa',
      'footer.blog': 'Blog',
      'footer.support': 'Soporte',
      'footer.helpCenter': 'Centro de Ayuda',
      'footer.contactUs': 'Contáctanos',
      'footer.faq': 'Preguntas Frecuentes',
      'footer.customerService': 'Servicio al Cliente',
      'footer.products': 'Productos',
      'footer.cashback': 'Cashback',
      'footer.instantCoupons': 'Cupones Instantáneos',
      'footer.rewards': 'Recompensas',
      'footer.partnerships': 'Alianzas',
      'footer.legal': 'Legal',
      'footer.privacyPolicy': 'Política de Privacidad',
      'footer.termsOfService': 'Términos de Servicio',
      'footer.cookiePolicy': 'Política de Cookies',
      'footer.gdpr': 'RGPD',
      'footer.followUs': 'Síguenos',
      'footer.facebook': 'Facebook',
      'footer.twitter': 'Twitter',
      'footer.instagram': 'Instagram',
      'footer.linkedin': 'LinkedIn',
      'footer.youtube': 'YouTube',
      'footer.allRightsReserved': 'Todos los derechos reservados',
      'footer.version': 'v1.0.0'
    }
  };

  constructor() {
    // Load saved language or detect from browser
    const savedLanguage = localStorage.getItem('preferredLanguage') || 
                         sessionStorage.getItem('preferredLanguage') ||
                         this.detectBrowserLanguage();
    
    this.setLanguage(savedLanguage);
  }

  private detectBrowserLanguage(): string {
    const browserLang = navigator.language.split('-')[0];
    return this.availableLanguages.find(lang => lang.code === browserLang)?.code || 'en';
  }

  public setLanguage(languageCode: string): void {
    if (this.availableLanguages.find(lang => lang.code === languageCode)) {
      this.currentLanguageSubject.next(languageCode);
      this.currentLanguageSignal.set(languageCode);
      
      // Save preference
      localStorage.setItem('preferredLanguage', languageCode);
      sessionStorage.setItem('preferredLanguage', languageCode);
      
      // Update document lang attribute
      document.documentElement.lang = languageCode;
    }
  }

  public getCurrentLanguage(): string {
    return this.currentLanguageSubject.value;
  }

  public getCurrentLanguageInfo(): LanguageOption {
    return this.availableLanguages.find(lang => lang.code === this.getCurrentLanguage()) || this.availableLanguages[0];
  }

  public getOtherLanguages(): LanguageOption[] {
    return this.availableLanguages.filter(lang => lang.code !== this.getCurrentLanguage());
  }

  public translate(key: keyof TranslationKeys | string): string {
    const currentLang = this.getCurrentLanguage();
    const translation = (this.translations[currentLang] as any)?.[key];
    
    // Fallback to English if translation not found
    if (!translation && currentLang !== 'en') {
      return (this.translations['en'] as any)?.[key] || key;
    }
    
    return translation || key;
  }

  // Computed signal for reactive translations
  public getTranslation(key: keyof TranslationKeys) {
    return computed(() => {
      const currentLang = this.currentLanguageSignal();
      const translation = this.translations[currentLang]?.[key];
      
      if (!translation && currentLang !== 'en') {
        return this.translations['en']?.[key] || key;
      }
      
      return translation || key;
    });
  }

  // Observable for reactive translations
  public getTranslation$(key: keyof TranslationKeys | string): Observable<string> {
    return new Observable(observer => {
      const updateTranslation = () => {
        observer.next(this.translate(key));
      };
      
      // Initial value
      updateTranslation();
      
      // Subscribe to language changes
      const subscription = this.currentLanguage$.subscribe(() => {
        updateTranslation();
      });
      
      return () => subscription.unsubscribe();
    });
  }
}
