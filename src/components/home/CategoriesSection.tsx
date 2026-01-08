import { Link } from 'react-router-dom';
import { Wrench, Construction, Droplets, Zap, Home } from 'lucide-react';

const categories = [
  {
    id: 'instruments',
    name: 'Инструменты',
    description: 'Ручной и электроинструмент',
    icon: Wrench,
    color: 'bg-blue-500',
    href: '/catalog?category=instruments',
  },
  {
    id: 'building',
    name: 'Строительные материалы',
    description: 'Всё для строительства и ремонта',
    icon: Construction,
    color: 'bg-amber-500',
    href: '/catalog?category=building',
  },
  {
    id: 'plumbing',
    name: 'Сантехника',
    description: 'Краны, трубы, смесители',
    icon: Droplets,
    color: 'bg-cyan-500',
    href: '/catalog?category=plumbing',
  },
  {
    id: 'electrical',
    name: 'Электротовары',
    description: 'Провода, розетки, лампы',
    icon: Zap,
    color: 'bg-yellow-500',
    href: '/catalog?category=electrical',
  },
  {
    id: 'home',
    name: 'Для дома и сада',
    description: 'Товары для быта и дачи',
    icon: Home,
    color: 'bg-green-500',
    href: '/catalog?category=home',
  },
];

export function CategoriesSection() {
  return (
    <section className="py-16 lg:py-20 bg-secondary/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
            Категории товаров
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Широкий ассортимент хозяйственных товаров для любых нужд
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.id}
                to={category.href}
                className="group bg-card border border-border rounded-2xl p-6 text-center hover:border-primary/30 hover:turan-shadow transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {category.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
