import React, { useState, useEffect } from 'react';

export default function PremiumCoffeeSlider() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    const slides = [
        {
            id: 1,
            title: "Artisan Coffee",
            subtitle: "Hand-Crafted Excellence",
            description: "The Newtown sofa range is the first product Jonas Wagell has designed for Zaazuo, but one of the last to be finalized and launched.",
            image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=1200&h=800&fit=crop",
            particles: "🌿☕✨",
            color: "amber"
        },
        {
            id: 2,
            title: "Espresso Bar",
            subtitle: "Italian Tradition",
            description: "The Newtown sofa range is the first product Jonas Wagell has designed for Zaazuo, but one of the last to be finalized and launched.",
            image: "https://images.unsplash.com/photo-1511920170033-f8396924c348?w=1200&h=800&fit=crop",
            particles: "☕💫🎯",
            color: "orange"
        },
        {
            id: 3,
            title: "Cold Brew",
            subtitle: "Summer Perfection",
            description: "The Newtown sofa range is the first product Jonas Wagell has designed for Zaazuo, but one of the last to be finalized and launched.",
            image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=1200&h=800&fit=crop",
            particles: "❄️☕🌊",
            color: "cyan"
        }
    ];

    const nextSlide = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrentSlide((prev) => (prev + 1) % slides.length);
            setTimeout(() => setIsAnimating(false), 700);
        }
    };

    const prevSlide = () => {
        if (!isAnimating) {
            setIsAnimating(true);
            setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
            setTimeout(() => setIsAnimating(false), 700);
        }
    };

    const goToSlide = (index) => {
        if (!isAnimating && index !== currentSlide) {
            setIsAnimating(true);
            setCurrentSlide(index);
            setTimeout(() => setIsAnimating(false), 700);
        }
    };

    useEffect(() => {
        const timer = setInterval(nextSlide, 6000);
        return () => clearInterval(timer);
    }, [isAnimating]);

    return (
        <div className="relative h-[800px] w-full overflow-hidden bg-black" style={{ maxWidth: '100%', margin: '0 auto' }}>
            <div className="absolute inset-0 opacity-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            <div className="absolute inset-0 overflow-hidden" style={{ width: '100%', height: '100%' }}>
                <div
                    className="flex h-full transition-all duration-700 ease-in-out"
                    style={{
                        transform: `translateX(-${currentSlide * 100}%)`,
                        width: `${slides.length * 100}%`,
                        willChange: 'transform'
                    }}
                >
                    {slides.map((slide, index) => (
                        <div
                            key={slide.id}
                            className="relative min-w-full h-full flex-shrink-0 overflow-hidden"
                            style={{ width: '100%' }}
                        >
                            <div
                                className="absolute inset-0 transition-transform duration-1000"
                                style={{
                                    transform: currentSlide === index ? 'scale(1)' : 'scale(1.1)'
                                }}
                            >
                                <img
                                    src={slide.image}
                                    alt={slide.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent"></div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                            </div>

                            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                {[...Array(8)].map((_, i) => (
                                    <div
                                        key={i}
                                        className="absolute text-4xl opacity-20 animate-float"
                                        style={{
                                            left: `${Math.random() * 100}%`,
                                            top: `${Math.random() * 100}%`,
                                            animationDelay: `${i * 0.5}s`,
                                            animationDuration: `${8 + i}s`
                                        }}
                                    >
                                        {slide.particles[i % slide.particles.length]}
                                    </div>
                                ))}
                            </div>

                            <div className="relative h-full flex items-center px-8 md:px-20 lg:px-32">
                                <div className="max-w-2xl space-y-8">
                                    <div
                                        className="inline-block backdrop-blur-md px-6 py-2 rounded-full"
                                        style={{
                                            animation: currentSlide === index ? 'slideInLeft 0.8s ease-out' : 'none',
                                            backgroundColor: slide.color === 'amber' ? 'rgba(251, 191, 36, 0.2)' :
                                                slide.color === 'orange' ? 'rgba(249, 115, 22, 0.2)' :
                                                    'rgba(6, 182, 212, 0.2)',
                                            borderColor: slide.color === 'amber' ? 'rgba(251, 191, 36, 0.3)' :
                                                slide.color === 'orange' ? 'rgba(249, 115, 22, 0.3)' :
                                                    'rgba(6, 182, 212, 0.3)',
                                            border: '1px solid'
                                        }}
                                    >
                                        <span className="text-white text-sm font-semibold tracking-wider">
                                            ★ PREMIUM SELECTION
                                        </span>
                                    </div>

                                    <h3
                                        className="text-2xl md:text-3xl font-light tracking-widest"
                                        style={{
                                            fontFamily: "Satisfy",
                                            animation: currentSlide === index ? 'slideInLeft 0.8s ease-out 0.1s both' : 'none',
                                            color: slide.color === 'amber' ? '#fcd34d' :
                                                slide.color === 'orange' ? '#fb923c' :
                                                    '#22d3ee'
                                        }}
                                    >
                                        {slide.subtitle}
                                    </h3>
                                    <h2
                                        className="text-white text-6xl md:text-8xl font-bold leading-tight"
                                        style={{
                                            fontFamily: "Story Script",
                                            animation: currentSlide === index ? 'slideInLeft 0.8s ease-out 0.2s both' : 'none',
                                            textShadow: '0 10px 30px rgba(0,0,0,0.5)'
                                        }}
                                    >
                                        {slide.title}
                                    </h2>

                                    <p
                                        className="text-gray-200 text-xl md:text-2xl font-light leading-relaxed"
                                        style={{
                                            animation: currentSlide === index ? 'slideInLeft 0.8s ease-out 0.3s both' : 'none'
                                        }}
                                    >
                                        {slide.description}
                                    </p>
                                    <div
                                        className="flex flex-wrap gap-4 pt-4"
                                        style={{
                                            animation: currentSlide === index ? 'slideInLeft 0.8s ease-out 0.4s both' : 'none'
                                        }}
                                    >
                                        <button
                                            className="group relative overflow-hidden px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                                            style={{
                                                background: slide.color === 'amber' ? 'linear-gradient(to right, #f59e0b, #d97706)' :
                                                    slide.color === 'orange' ? 'linear-gradient(to right, #ea580c, #c2410c)' :
                                                        'linear-gradient(to right, #0891b2, #0e7490)',
                                                boxShadow: slide.color === 'amber' ? '0 10px 40px rgba(245, 158, 11, 0.4)' :
                                                    slide.color === 'orange' ? '0 10px 40px rgba(234, 88, 12, 0.4)' :
                                                        '0 10px 40px rgba(8, 145, 178, 0.4)'
                                            }}
                                        >
                                            <span className="relative z-10 text-white flex items-center gap-2">
                                                Add to cart
                                                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path d="M13 7l5 5m0 0l-5 5m5-5H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <div className="absolute inset-0 bg-white/20 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                        </button>

                                        <button className="bg-white/10 backdrop-blur-md border-2 border-white/30 text-white hover:bg-white hover:text-black px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 hover:shadow-xl">
                                            Read More
                                        </button>
                                    </div>

                                    <div className="flex gap-8 pt-6 border-t border-white/20">
                                        <div>
                                            <div className="text-3xl font-bold text-white">100+</div>
                                            <div className="text-sm text-gray-400">Type</div>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold text-white">50K+</div>
                                            <div className="text-sm text-gray-400">Happy Customer</div>
                                        </div>
                                        <div>
                                            <div className="text-3xl font-bold text-white">4.9★</div>
                                            <div className="text-sm text-gray-400">Rating</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <button
                onClick={prevSlide}
                disabled={isAnimating}
                className="absolute left-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-xl hover:bg-white/20 border border-white/20 p-5 rounded-full shadow-2xl transition-all duration-300 group disabled:opacity-50 hover:scale-110 z-10"
            >
                <svg className="w-7 h-7 text-white group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M15 19l-7-7 7-7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            <button
                onClick={nextSlide}
                disabled={isAnimating}
                className="absolute right-8 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-xl hover:bg-white/20 border border-white/20 p-5 rounded-full shadow-2xl transition-all duration-300 group disabled:opacity-50 hover:scale-110 z-10"
            >
                <svg className="w-7 h-7 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path d="M9 5l7 7-7 7" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 bg-black/30 backdrop-blur-md px-6 py-3 rounded-full border border-white/10 z-10">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        disabled={isAnimating}
                        className={`transition-all duration-500 rounded-full ${currentSlide === index
                                ? 'bg-white w-16 h-4 shadow-lg shadow-white/50'
                                : 'bg-white/30 w-4 h-4 hover:bg-white/50'
                            }`}
                    />
                ))}
            </div>

            <div className="absolute top-8 right-8 bg-black/50 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 z-10">
                <span className="text-white font-bold text-lg">
                    {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
            </div>
            

            <style jsx>{`
        @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
        }

        @keyframes float {
        0%, 100% {
            transform: translateY(0) rotate(0deg);
            opacity: 0.2;
        }
        50% {
            transform: translateY(-20px) rotate(180deg);
            opacity: 0.4;
        }
        }

        .animate-float {
        animation: float 10s ease-in-out infinite;
        }
        `}</style>
        </div>
        
    );
    
}