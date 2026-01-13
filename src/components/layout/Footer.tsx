import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const categories = [
  { href: '/catalog?category=instruments', label: 'Инструменты' },
  { href: '/catalog?category=building', label: 'Строительные материалы' },
  { href: '/catalog?category=plumbing', label: 'Сантехника' },
  { href: '/catalog?category=electrical', label: 'Электротовары' },
  { href: '/catalog?category=home', label: 'Товары для дома и сада' },
];

const infoLinks = [
  { href: '/about', label: 'О компании' },
  { href: '/contacts', label: 'Контакты' },
  { href: '/delivery', label: 'Доставка' },
  { href: '/warranty', label: 'Гарантия' },
];

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo and description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-xl font-bold text-accent-foreground">Т</span>
              </div>
              <span className="text-xl font-bold">ТУРАН</span>
            </Link>
            <p className="text-sm text-primary-foreground/80">
              Ваш надёжный партнёр в мире хозяйственных товаров. Качество, которому доверяют с 2015 года.
            </p>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-semibold mb-4">Категории</h4>
            <ul className="space-y-2">
              {categories.map((cat) => (
                <li key={cat.href}>
                  <Link 
                    to={cat.href} 
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-semibold mb-4">Информация</h4>
            <ul className="space-y-2">
              {infoLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    to={link.href} 
                    className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Phone className="h-4 w-4" />
                <a href="tel:+77755738123" className="hover:text-primary-foreground">
                  +7 (775) 573-81-23
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Mail className="h-4 w-4" />
                <a href="mailto:info@turan.kz" className="hover:text-primary-foreground">
                  info@turan.kz
                </a>
              </li>
              <li className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 mt-0.5" />
                <span>г. Алматы, ул. Примерная, 123</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-primary-foreground/80">
                <Clock className="h-4 w-4" />
                <span>Пн-Вс: 9:00 - 20:00</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/60">
            © 2025 ТУРАН. Все права защищены. Основатель: Даврон бек
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://wa.me/77771234567" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-primary-foreground/80 hover:text-primary-foreground flex items-center gap-1"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
