import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { featuredProducts } from '@/data/products';
import heroImage from '@/assets/hero-banner.jpg';
import { ArrowRight, Zap, Shield, Truck, Headphones } from 'lucide-react';

const Index = () => {
  const categories = [
    {
      name: 'Devices',
      path: '/devices',
      image: 'https://vapebazaar.pk/wp-content/uploads/2025/01/4-5-280x280.png',
      count: '1010+ Products'
    },
    {
      name: 'E-Juices',
      path: '/e-juices',
      image: 'https://vapebazaar.pk/wp-content/uploads/2025/01/6-4-280x280.png',
      count: '485+ Products'
    },
    {
      name: 'Pod Systems',
      path: '/pod-systems',
      image: 'https://vapebazaar.pk/wp-content/uploads/2025/01/3-4-280x280.png',
      count: '257+ Products'
    },
    {
      name: 'Disposable Vapes',
      path: '/disposable-vapes',
      image: 'https://vapebazaar.pk/wp-content/uploads/2025/01/2-7-280x280.png',
      count: '350+ Products'
    }
  ];

  const features = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: 'Best Quality Products',
      description: 'Premium vaping devices from top global brands'
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: 'Authentic Guarantee',
      description: '100% authentic products with warranty'
    },
    {
      icon: <Truck className="h-8 w-8" />,
      title: 'Fast Delivery',
      description: 'Quick delivery across Pakistan'
    },
    {
      icon: <Headphones className="h-8 w-8" />,
      title: '24/7 Support',
      description: 'Expert customer support available'
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            SUPER SALE ON<br />
            <span className="text-transparent bg-clip-text gradient-hero">
              DISPOSABLES
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            DISCOUNT UP TO 50%
          </p>
          <Button asChild variant="hero" size="lg" className="text-lg px-8 py-6">
            <Link to="/disposable-vapes">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              WHY CHOOSE US AS YOUR VAPE SHOP?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We offer the best vapes in Pakistan and a wide variety of quality Vapes, E-liquids, 
              and Accessories, all manufactured by top companies worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 text-primary">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">TOP CATEGORIES</h2>
            <p className="text-lg text-muted-foreground">
              Explore our wide range of premium vaping products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.path}
                to={category.path}
                className="group block"
              >
                <div className="bg-card rounded-lg p-6 text-center shadow-card hover:shadow-elevated transition-smooth">
                  <div className="w-20 h-20 mx-auto mb-4 overflow-hidden rounded-lg">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-smooth"
                    />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground">{category.count}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">FEATURED PRODUCTS</h2>
            <p className="text-lg text-muted-foreground">
              Handpicked premium products for the best vaping experience
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="orange" size="lg">
              <Link to="/devices">
                View All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
