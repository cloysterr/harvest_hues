import { Button } from "./components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Star, Phone, Mail, MessageCircle, Instagram, Facebook } from "lucide-react";
import { useState } from "react";

export default function App() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const services = [
    {
      title: "Birthday Celebrations",
      description: "Colorful and fun packaging that brings joy to every birthday celebration.",
      image: "https://images.unsplash.com/photo-1615201768474-4eb0a93e361d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMGdpZnQlMjB3cmFwcGluZyUyMGNvbG9yZnVsfGVufDF8fHx8MTc1ODIxMDA2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Wedding Elegance",
      description: "Sophisticated white and gold packaging perfect for wedding gifts and celebrations.",
      image: "https://images.unsplash.com/photo-1731763905104-c02e150ad178?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWRkaW5nJTIwZ2lmdCUyMGJveCUyMHdoaXRlJTIwZWxlZ2FudHxlbnwxfHx8fDE3NTgyMTAwNjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Corporate Gifts",
      description: "Professional and refined packaging for business gifts and corporate events.",
      image: "https://images.unsplash.com/photo-1671749999622-4087a86868cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjBnaWZ0JTIwcGFja2FnaW5nJTIwYnVzaW5lc3N8ZW58MXx8fHwxNzU4MjEwMDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    },
    {
      title: "Festival Specials",
      description: "Traditional and culturally inspired packaging for festival gifts and occasions.",
      image: "https://images.unsplash.com/photo-1754604335671-8a4b356046c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZXN0aXZhbCUyMGdpZnQlMjB3cmFwcGluZyUyMHRyYWRpdGlvbmFsfGVufDF8fHx8MTc1ODIxMDA2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
    }
  ];

  const portfolioImages = [
    {
      url: "https://images.unsplash.com/photo-1732532973406-0a82b447739c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwd3JhcHBpbmclMjBwb3J0Zm9saW8lMjBzaG93Y2FzZXxlbnwxfHx8fDE3NTgyMTAwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      label: "Premium Gift Collection"
    },
    {
      url: "https://images.unsplash.com/photo-1602177719868-98d27643bf99?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBnaWZ0JTIwYm94JTIwY29sbGVjdGlvbnxlbnwxfHx8fDE3NTgyMTAwNjh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      label: "Luxury Gift Boxes"
    },
    {
      url: "https://images.unsplash.com/photo-1453834190665-46ff0a1fbd5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd3JhcHBpbmclMjBwYXBlciUyMHJpYmJvbnxlbnwxfHx8fDE3NTgyMTAwNjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      label: "Elegant Ribbon Work"
    },
    {
      url: "https://images.unsplash.com/photo-1756830397026-618f83507a5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBnaWZ0JTIwcGFja2FnaW5nfGVufDF8fHx8MTc1ODIxMDA2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      label: "Professional Packaging"
    },
    {
      url: "https://images.unsplash.com/photo-1667864811044-b0bcd9ed4a46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBnaWZ0JTIwd3JhcHBpbmclMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NTgyMTAwNzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      label: "Custom Creative Design"
    },
    {
      url: "https://images.unsplash.com/photo-1733495723833-d9693740b521?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjBnaWZ0JTIwcHJlc2VudGF0aW9ufGVufDF8fHx8MTc1ODIxMDA3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      label: "Beautiful Presentation"
    }
  ];

  const packages = [
    {
      name: "Basic",
      price: "₹500 - ₹1,000",
      features: [
        "Standard wrapping paper",
        "Basic ribbon",
        "Gift tag included",
        "1-2 day turnaround"
      ]
    },
    {
      name: "Premium",
      price: "₹1,500 - ₹3,000",
      features: [
        "Premium wrapping materials",
        "Satin ribbons",
        "Custom gift tags",
        "Decorative elements",
        "Same day delivery available"
      ]
    },
    {
      name: "Luxury",
      price: "₹3,500 - ₹8,000",
      features: [
        "Designer wrapping paper",
        "Velvet ribbons",
        "Personalized cards",
        "Luxury box options",
        "Hand-crafted details",
        "Express delivery"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      text: "Absolutely stunning packaging! Made my anniversary gift extra special.",
      rating: 5,
      avatar: "SJ"
    },
    {
      name: "Raj Patel",
      text: "Professional service for our corporate gifts. Highly recommended!",
      rating: 5,
      avatar: "RP"
    },
    {
      name: "Emily Chen",
      text: "Beautiful work for my wedding favors. Every detail was perfect.",
      rating: 5,
      avatar: "EC"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Import Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
      
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1667869285880-4097f8b153d6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd3JhcHBlZCUyMGdpZnQlMjBib3glMjBsdXh1cnl8ZW58MXx8fHwxNzU4MjEwMDYzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/20" />
        
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 
            className="text-4xl md:text-6xl lg:text-7xl mb-6 leading-tight"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: '700' }}
          >
            Beautiful Packaging for Special Occasions
          </h1>
          <p 
            className="text-lg md:text-xl lg:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed opacity-90"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: '300' }}
          >
            Make every gift unforgettable with my bespoke packaging services.
          </p>
          <Button 
            size="lg" 
            className="bg-rose-400 hover:bg-rose-500 text-white px-8 py-4 text-lg rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
            style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
          >
            Book Now
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 
            className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900"
            style={{ fontFamily: 'Playfair Display, serif', fontWeight: '600' }}
          >
            Our Services
          </h2>
          <p 
            className="text-lg text-gray-600 max-w-2xl mx-auto"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Specialized packaging solutions for every occasion and celebration
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <div className="aspect-video relative overflow-hidden">
                <ImageWithFallback
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>
              <CardHeader>
                <CardTitle 
                  className="text-xl text-gray-900"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  {service.title}
                </CardTitle>
                <CardDescription 
                  className="text-gray-600"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  {service.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      {/* Portfolio Gallery */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: '600' }}
            >
              Portfolio
            </h2>
            <p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              A showcase of our finest gift packaging creations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioImages.map((item, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300"
                style={{ height: index % 3 === 0 ? '300px' : index % 3 === 1 ? '250px' : '350px' }}
              >
                <ImageWithFallback
                  src={item.url}
                  alt={item.label}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
                  <span 
                    className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-lg px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                  >
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages/Pricing */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: '600' }}
            >
              Packages
            </h2>
            <p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Choose the perfect package for your gifting needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <Card 
                key={index} 
                className={`text-center p-6 hover:shadow-lg transition-all duration-300 ${
                  index === 1 ? 'border-rose-400 border-2 transform scale-105' : ''
                }`}
              >
                <CardHeader>
                  <CardTitle 
                    className="text-2xl text-gray-900 mb-2"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    {pkg.name}
                  </CardTitle>
                  <div 
                    className="text-3xl text-rose-500 mb-4"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: '600' }}
                  >
                    {pkg.price}
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex} 
                        className="text-gray-600"
                        style={{ fontFamily: 'Inter, sans-serif' }}
                      >
                        ✓ {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${
                      index === 1 
                        ? 'bg-rose-500 hover:bg-rose-600 text-white' 
                        : 'bg-gray-100 hover:bg-gray-200 text-gray-900'
                    }`}
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                  >
                    Select Package
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: '600' }}
            >
              What Our Clients Say
            </h2>
          </div>
          
          <div className="text-center">
            <Card className="p-8 shadow-lg">
              <CardContent>
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p 
                  className="text-lg text-gray-700 mb-6 italic"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  "{testimonials[activeTestimonial].text}"
                </p>
                <div className="flex items-center justify-center">
                  <div className="w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center text-white mr-4">
                    <span style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}>
                      {testimonials[activeTestimonial].avatar}
                    </span>
                  </div>
                  <div>
                    <p 
                      className="text-gray-900"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                    >
                      {testimonials[activeTestimonial].name}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === activeTestimonial ? 'bg-rose-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 
              className="text-3xl md:text-4xl lg:text-5xl mb-4 text-gray-900"
              style={{ fontFamily: 'Playfair Display, serif', fontWeight: '600' }}
            >
              Get In Touch
            </h2>
            <p 
              className="text-lg text-gray-600 max-w-2xl mx-auto"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              Ready to make your gifts extraordinary? Let's discuss your packaging needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="p-8">
              <CardHeader>
                <CardTitle 
                  className="text-2xl text-gray-900 mb-4"
                  style={{ fontFamily: 'Playfair Display, serif' }}
                >
                  Send us a message
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  <div>
                    <Input 
                      placeholder="Your Name" 
                      className="w-full"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                  <div>
                    <Input 
                      type="email" 
                      placeholder="Your Email" 
                      className="w-full"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                  <div>
                    <Textarea 
                      placeholder="Tell us about your project..." 
                      rows={5} 
                      className="w-full"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    />
                  </div>
                  <Button 
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white"
                    style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="text-center">
                <h3 
                  className="text-2xl text-gray-900 mb-6"
                  style={{ fontFamily: 'Playfair Display, serif', fontWeight: '500' }}
                >
                  Connect with us
                </h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p 
                      className="text-gray-900"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                    >
                      WhatsApp
                    </p>
                    <p 
                      className="text-gray-600"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      +91 98765 43210
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p 
                      className="text-gray-900"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                    >
                      Phone
                    </p>
                    <p 
                      className="text-gray-600"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      +91 98765 43210
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-rose-400 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p 
                      className="text-gray-900"
                      style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
                    >
                      Email
                    </p>
                    <p 
                      className="text-gray-600"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      hello@giftpackaging.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Logo */}
            <div>
              <h3 
                className="text-2xl mb-4"
                style={{ fontFamily: 'Playfair Display, serif', fontWeight: '600' }}
              >
                Gift Packaging
              </h3>
              <p 
                className="text-gray-400"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Making every gift unforgettable with beautiful, bespoke packaging services.
              </p>
            </div>
            
            {/* Quick Links */}
            <div>
              <h4 
                className="text-lg mb-4"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
              >
                Quick Links
              </h4>
              <ul className="space-y-2">
                {['Services', 'Portfolio', 'Packages', 'Contact'].map((link) => (
                  <li key={link}>
                    <a 
                      href={`#${link.toLowerCase()}`} 
                      className="text-gray-400 hover:text-white transition-colors duration-300"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            {/* Social Icons */}
            <div>
              <h4 
                className="text-lg mb-4"
                style={{ fontFamily: 'Inter, sans-serif', fontWeight: '500' }}
              >
                Follow Us
              </h4>
              <div className="flex space-x-4">
                <a href="#" className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300">
                  <Instagram className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300">
                  <Facebook className="w-5 h-5 text-white" />
                </a>
                <a href="#" className="w-10 h-10 bg-rose-500 rounded-full flex items-center justify-center hover:bg-rose-600 transition-colors duration-300">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.109-2.073-.312.286-.465.713-1.227.713-1.227s.179.333.568.333c1.686 0 2.866-1.519 2.866-3.546 0-1.536-.887-2.979-3.034-2.979-2.27 0-3.295 1.624-3.295 2.979 0 .746.399 1.679.399 1.679s-.717-.399-.717-1.679c0-2.27 1.764-4.085 4.162-4.085 2.316 0 4.162 1.764 4.162 4.085C16.751 17.481 14.316 19 12 19z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center">
            <p 
              className="text-gray-400"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              © 2024 Gift Packaging Service. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}