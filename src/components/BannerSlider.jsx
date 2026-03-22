import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";               
import "swiper/css/navigation";    
import "swiper/css/pagination";    
import { Navigation, Pagination, Autoplay, EffectFade } from "swiper/modules";  
import banner1 from '../assets/banner1.jpg'
import banner2 from '../assets/banner2.jpg'
import banner3 from '../assets/banner3.jpg'

const BannerSlider = () => {
  const slides = [
    {
      title: "Luxury Villas for Sale",
      subtitle: "Find your dream home in prime locations.",
      img: banner1,
    },
    {
      title: "Modern Apartments",
      subtitle: "Comfortable living with premium amenities.",
      img: banner2,
    },
    {
      title: "Spacious Townhouses",
      subtitle: "Perfect homes for families.",
      img: banner3,
    },
    {
      title: 'Luxury on prime',
      subtitle: 'There you go to find your own luxury house',
      img: 'https://images.unsplash.com/photo-1605146769289-440113cc3d00?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0'
    }
  ];

  return (
    <div className="w-full">
      <Swiper
        slidesPerView={1}
        loop={true}
        navigation={true}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        className="h-64 sm:h-90 md:h-96 lg:h-200 relative"
        modules={[Navigation, Autoplay, EffectFade, Pagination]}
        effect="fade"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="w-full h-full bg-cover bg-center relative flex items-center justify-center"
              style={{ backgroundImage: `url(${slide.img})` }}
            >
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-black/60"></div>

              {/* Content */}
              <div className="relative z-10 text-center lg:border-2 lg:border-secondary max-w-xl px-4 sm:px-6 sm:py-8 md:px-8 lg:bg-black/30 rounded-lg">
                <h2 className="text-xl sm:text-2xl md:text-4xl font-bold text-white mb-4">{slide.title}</h2>
                <p className="text-sm sm:text-base md:text-lg text-white mb-6">{slide.subtitle}</p>
                <a
                  href="#properties"
                  className="inline-block px-6 py-2 sm:px-8 sm:py-3 bg-primary hover:bg-primary/90 rounded text-white font-medium transition"
                >
                  View Listings
                </a>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default BannerSlider;