import { Layout } from '@/components/layout/Layout';
import { User } from 'lucide-react';

const About = () => {
  return (
    <Layout>
      <div className="container py-12 lg:py-16">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">О компании ТУРАН</h1>
        <div className="prose prose-lg max-w-3xl">
          <p className="text-muted-foreground text-lg mb-6">
            Хозяйственный магазин «ТУРАН» — это ваш надёжный партнёр в мире строительных и хозяйственных товаров. 
            Мы работаем на рынке Казахстана с 2015 года и за это время заслужили доверие тысяч клиентов.
          </p>
          <div className="bg-secondary/50 rounded-2xl p-6 my-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
                <User className="h-8 w-8 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-xl">Даврон бек</h3>
                <p className="text-muted-foreground">Основатель компании</p>
              </div>
            </div>
            <p className="text-muted-foreground italic">
              "Наша миссия — обеспечить каждый дом в Казахстане качественными инструментами и материалами по доступным ценам."
            </p>
          </div>
          <p className="text-muted-foreground">
            Мы предлагаем широкий ассортимент инструментов, строительных материалов, сантехники и электротоваров 
            от проверенных производителей. Гарантия качества и быстрая доставка по всей стране.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default About;
