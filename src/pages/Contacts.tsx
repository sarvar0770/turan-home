import { Layout } from '@/components/layout/Layout';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Contacts = () => {
  return (
    <Layout>
      <div className="container py-12 lg:py-16">
        <h1 className="text-3xl lg:text-4xl font-bold text-foreground mb-8">Контакты</h1>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <Phone className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Телефон</h3>
                <a href="tel:+77771234567" className="text-muted-foreground hover:text-primary">+7 (777) 123-45-67</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Mail className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Email</h3>
                <a href="mailto:info@turan.kz" className="text-muted-foreground hover:text-primary">info@turan.kz</a>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Адрес</h3>
                <p className="text-muted-foreground">г. Алматы, ул. Примерная, 123</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Clock className="h-6 w-6 text-primary mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Режим работы</h3>
                <p className="text-muted-foreground">Пн-Вс: 9:00 - 20:00</p>
              </div>
            </div>
            <Button asChild className="bg-accent hover:bg-accent/90 mt-4">
              <a href="https://wa.me/77771234567" target="_blank" rel="noopener noreferrer">
                Написать в WhatsApp
              </a>
            </Button>
          </div>
          <div className="bg-secondary/50 rounded-2xl h-80 flex items-center justify-center">
            <p className="text-muted-foreground">Карта (Google Maps)</p>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Contacts;
