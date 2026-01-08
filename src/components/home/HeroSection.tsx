import { Link } from 'react-router-dom';
import { ArrowRight, Truck, Shield, Headphones } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden turan-gradient">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
      
      <div className="container relative py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left animate-fade-in">
            <div className="inline-block">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium">
                🏪 Хозяйственный магазин №1
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Всё для дома<br />
              <span className="text-accent">в одном месте</span>
            </h1>
            
            <p className="text-lg text-white/80 max-w-lg mx-auto lg:mx-0">
              Инструменты, строительные материалы, сантехника и электротовары 
              по лучшим ценам в Казахстане. Доставка по всей стране.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link to="/catalog">
                  Перейти в каталог
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                <Link to="/about">
                  О компании
                </Link>
              </Button>
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute inset-0 bg-accent/20 rounded-3xl blur-3xl" />
              <div className="relative bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-5xl">🔧</span>
                    <p className="mt-2 text-white font-medium">Инструменты</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-5xl">🧱</span>
                    <p className="mt-2 text-white font-medium">Стройматериалы</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-5xl">🚿</span>
                    <p className="mt-2 text-white font-medium">Сантехника</p>
                  </div>
                  <div className="bg-white/10 rounded-2xl p-6 text-center">
                    <span className="text-5xl">⚡</span>
                    <p className="mt-2 text-white font-medium">Электрика</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-xl p-5">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <Truck className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Быстрая доставка</h3>
              <p className="text-sm text-white/70">По всему Казахстану</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-xl p-5">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <Shield className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Гарантия качества</h3>
              <p className="text-sm text-white/70">Только проверенные бренды</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white/10 backdrop-blur rounded-xl p-5">
            <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <Headphones className="h-6 w-6 text-accent-foreground" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Поддержка 24/7</h3>
              <p className="text-sm text-white/70">Всегда на связи</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
