'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, Clock, Shield, Users, Phone, Star } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  headline: 'Services à domicile professionnels en France',
  subheadline:
    'Plomberie, électricité, ménage, jardinage et bien plus. Des experts qualifiés interviennent chez vous rapidement et en toute sécurité.',
  tagline: 'Votre partenaire de confiance pour tous vos services à domicile',
  ctaText: 'Demander un devis gratuit',
  ctaHref: '/devis',
  secondaryCtaText: 'Nos services',
  secondaryCtaHref: '/services',
  phoneText: 'Appelez-nous',
  phoneNumber: '01 23 45 67 89',
  features: [
    'Intervention sous 24h',
    'Professionnels certifiés',
    'Devis transparent',
    'Satisfaction garantie',
  ],
  trustIndicators: ['Plus de 5000 clients satisfaits', 'Disponible 7j/7', 'Assurance tous risques'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleCtaClick = () => {
    navigate(config.ctaHref);
  };

  const handleSecondaryCtaClick = () => {
    navigate(config.secondaryCtaHref);
  };

  const handlePhoneClick = () => {
    if (typeof window !== 'undefined') {
      window.location.href = `tel:${config.phoneNumber.replace(/\s/g, '')}`;
    }
  };

  return (
    <section id="hero" className="bg-background text-foreground py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Main Content */}
          <div className="text-center mb-12 lg:mb-16">
            <div
              className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <Badge variant="secondary" className="mb-6 text-sm font-medium">
                <span data-editable="tagline">{config.tagline}</span>
              </Badge>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                <span data-editable="headline">{config.headline}</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
                <span data-editable="subheadline">{config.subheadline}</span>
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg font-semibold"
                  onClick={handleCtaClick}
                  data-editable-href="ctaHref"
                  data-href={config.ctaHref}
                >
                  <span data-editable="ctaText">{config.ctaText}</span>
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  className="px-8 py-3 text-lg"
                  onClick={handleSecondaryCtaClick}
                  data-editable-href="secondaryCtaHref"
                  data-href={config.secondaryCtaHref}
                >
                  <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
                </Button>

                <Button
                  variant="ghost"
                  size="lg"
                  className="px-6 py-3 text-lg text-primary hover:text-primary/80"
                  onClick={handlePhoneClick}
                >
                  <Phone className="w-5 h-5 mr-2" />
                  <span data-editable="phoneText">{config.phoneText}</span>
                  <span className="ml-2 font-semibold" data-editable="phoneNumber">
                    {config.phoneNumber}
                  </span>
                </Button>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            {config.features.map((feature, idx) => (
              <Card
                key={idx}
                className="bg-card text-card-foreground border-border hover:shadow-lg transition-shadow duration-300"
              >
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-6 h-6 text-primary" />
                  </div>
                  <p className="font-medium">
                    <span data-editable={`features[${idx}]`}>{feature}</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Trust Indicators */}
          <div
            className={`bg-muted/50 rounded-lg p-8 transition-all duration-1000 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              {config.trustIndicators.map((indicator, idx) => (
                <div key={idx} className="flex items-center justify-center space-x-3">
                  {idx === 0 && <Users className="w-6 h-6 text-primary flex-shrink-0" />}
                  {idx === 1 && <Clock className="w-6 h-6 text-primary flex-shrink-0" />}
                  {idx === 2 && <Shield className="w-6 h-6 text-primary flex-shrink-0" />}
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="font-semibold text-foreground">
                      <span data-editable={`trustIndicators[${idx}]`}>{indicator}</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
