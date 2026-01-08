import { Check, Award, Clock, Wallet } from 'lucide-react';

const features = [
  {
    icon: Award,
    title: 'Качественные товары',
    description: 'Мы работаем только с проверенными поставщиками и брендами',
  },
  {
    icon: Wallet,
    title: 'Лучшие цены',
    description: 'Гибкая система скидок и регулярные акции для постоянных клиентов',
  },
  {
    icon: Clock,
    title: 'Быстрая обработка',
    description: 'Заказы обрабатываются в течение часа в рабочее время',
  },
  {
    icon: Check,
    title: 'Гарантия возврата',
    description: 'Возврат или обмен товара в течение 14 дней',
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-20 bg-primary text-primary-foreground">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Почему выбирают нас?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto">
            Более 10 лет мы помогаем казахстанцам обустраивать дома и реализовывать проекты
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur rounded-2xl p-6 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                  <Icon className="h-7 w-7 text-accent-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-primary-foreground/70">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
