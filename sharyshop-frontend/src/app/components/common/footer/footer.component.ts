import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  socialLinks = [
    { icon: 'ri-facebook-fill', url: 'https://facebook.com/sharyshop', label: 'Facebook' },
    { icon: 'ri-instagram-line', url: 'https://instagram.com/sharyshop', label: 'Instagram' },
    { icon: 'ri-tiktok-line', url: 'https://tiktok.com/@sharyshop', label: 'TikTok' },
    { icon: 'ri-pinterest-line', url: 'https://pinterest.com/sharyshop', label: 'Pinterest' }
  ];

  quickLinks = [
    { label: 'Inicio', path: '/' },
    { label: 'Colecciones', path: '/collections' },
    { label: 'Pulseras Miyuki', path: '/collections/pulseras-miyuki' },
    { label: 'Nuevos Productos', path: '/collections/new-arrivals' },
    { label: 'Best Sellers', path: '/collections/best-sellers' }
  ];

  customerLinks = [
    { label: 'Mi Cuenta', path: '/account' },
    { label: 'Mis Pedidos', path: '/orders' },
    { label: 'Carrito', path: '/cart' },
    { label: 'Favoritos', path: '/favorites' }
  ];

  infoLinks = [
    { label: 'Sobre Nosotros', path: '/about' },
    { label: 'Contacto', path: '/contact' },
    { label: 'Envíos', path: '/shipping' },
    { label: 'Devoluciones', path: '/returns' },
    { label: 'Términos y Condiciones', path: '/terms' },
    { label: 'Privacidad', path: '/privacy' }
  ];
}
