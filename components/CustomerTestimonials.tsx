
'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import styles from './CustomerTestimonials.module.css';


export default function CustomerTestimonials() {

  const testimonials = [
    {
      name: "Sarah Johnson",
      rating: 5,
      review:
        "Amazing service! My HP laptop was running extremely slow and kept freezing. The technician fixed it remotely in just 20 minutes. Lifesavers!",
      verified: "Verified Purchase • HP Pavilion Laptop"
    },
    {
      name: "Mike Chen",
      rating: 5,
      review:
        "Called for a Dell computer blue screen issue. The technician was knowledgeable and patient. Walked me through the entire process. Highly recommend!",
      verified: "Verified Purchase • Dell Inspiron Desktop"
    },
    {
      name: "Emily Davis",
      rating: 4.5,
      review:
        "Onsite service was fantastic! The technician arrived on time, diagnosed my Lenovo ThinkPad issue quickly, and had it working perfectly.",
      verified: "Verified Purchase • Lenovo ThinkPad"
    },
    {
      name: "Robert Martinez",
      rating: 5,
      review:
        "The live chat support was incredibly helpful. Got my HP computer's Wi-Fi connection working again in minutes.",
      verified: "Verified Purchase • HP Envy Desktop"
    },
    {
      name: "Lisa Thompson",
      rating: 4.5,
      review:
        "Great service overall. They helped me upgrade my Dell laptop's RAM and it's running like new.",
      verified: "Verified Purchase • Dell XPS Laptop"
    },
    {
      name: "David Wilson",
      rating: 5,
      review:
        "Called at 2 AM with a Lenovo computer emergency. They answered immediately and helped me fix the startup issue.",
      verified: "Verified Purchase • Lenovo IdeaPad"
    }
  ];

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    return (
      <div className="flex gap-1 text-yellow-400 text-sm">
        {[...Array(fullStars)].map((_, i) => (
          <span key={i}>★</span>
        ))}
        {hasHalfStar && <span>☆</span>}
      </div>
    );
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-lg text-gray-600">
            Real reviews from customers we've helped
          </p>
        </div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ 
            clickable: true, 
            dynamicBullets: true
          }}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index} className="h-auto">
              <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200 h-full flex flex-col min-h-[280px]">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gray-400 flex items-center justify-center text-white font-semibold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800">
                      {testimonial.name}
                    </h3>
                    {renderStars(testimonial.rating)}
                  </div>
                </div>

                <p className="text-gray-700 mb-4 leading-relaxed flex-grow">
                  "{testimonial.review}"
                </p>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-auto">
                  <span className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">
                    ✓
                  </span>
                  {testimonial.verified}
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        
        <div className="mt-8"></div>

      </div>
    </section>
  );
}
