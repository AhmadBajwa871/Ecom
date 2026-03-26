import React from 'react'
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const SliderComponent = Slider.default || Slider; // ✅ fix import

const TestimonialsData = [
    {
        id: 1,
        name: "Vector",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium ipsam, quia aliquid quod sapiente expedita? Ducimus voluptates repellendus voluptatum dolor.",
        img: "https://picsum.photos/101/101",  // ✅ fixed: https// → https://
    },
    {
        id: 2,
        name: "Satya",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium ipsam, quia aliquid quod sapiente expedita? Ducimus voluptates repellendus voluptatum dolor.",
        img: "https://picsum.photos/102/102",  // ✅ fixed
    },
    {
        id: 3,
        name: "Virat Vikram",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium ipsam, quia aliquid quod sapiente expedita? Ducimus voluptates repellendus voluptatum dolor.",
        img: "https://picsum.photos/104/104",  // ✅ fixed
    },
    {
        id: 4,
        name: "Kachra Seth",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium ipsam, quia aliquid quod sapiente expedita? Ducimus voluptates repellendus voluptatum dolor.",
        img: "https://picsum.photos/103/103",  // ✅ fixed
    },
    {
        id: 5,
        name: "Lalit Burari",
        text: "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Accusantium ipsam, quia aliquid quod sapiente expedita? Ducimus voluptates repellendus voluptatum dolor.",
        img: "https://picsum.photos/105/105",  // ✅ fixed
    },
];

const Testimonials = () => {

    const settings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToShow: 3,      // ✅ fixed: slideToShow → slidesToShow
        slidesToScroll: 1,    // ✅ fixed: slideToScroll → slidesToScroll
        autoplay: true,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true,
        pauseOnFocus: true,
        responsive: [
            {
                breakpoint: 10000,
                settings: {
                    slidesToShow: 3,    // ✅ fixed all typos here
                    slidesToScroll: 1,
                    infinite: true,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,   // ✅ fixed
                    slidesToScroll: 1,
                    initialSlide: 2,   // ✅ fixed: initialSlider → initialSlide
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,   // ✅ fixed
                    slidesToScroll: 1,
                },
            },
        ]
    };

    return (
        <div className='py-10 mb-10'>
            <div className="container mx-auto px-4">
                <div className="text-center mb-10 max-w-[600px] mx-auto">
                    <p className='text-sm text-primary' data-aos="fade-up">What our Customers are saying</p>
                    <h1 className="text-3xl font-bold" data-aos="fade-up">Testimonials</h1>
                    <p className='text-xs text-gray-400' data-aos="fade-up">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minus, optio id. Ea ipsam odit quasi, temporibus repudiandae eaque esse amet alias.
                    </p>
                </div>

                <div data-aos="zoom-in">
                    <SliderComponent {...settings}>  {/* ✅ fixed: Slider → SliderComponent */}
                        {TestimonialsData.map((data) => (
                            <div key={data.id} className='my-6'>
                                <div className="flex flex-col gap-4 shadow-lg py-8 px-6 mx-4 rounded-xl dark:bg-slate-600 bg-primary/10 relative">
                                    <div className='mb-4'>
                                        <img
                                            src={data.img}
                                            alt="testimonial"
                                            className='rounded-full w-20 h-20 object-cover'  // ✅ added object-cover
                                        />
                                    </div>
                                    <div className='flex flex-col gap-4'>
                                        <div className="space-y-3">
                                            <p className="text-xs dark:text-slate-300 text-gray-500">{data.text}</p>
                                            <h1 className='text-xl font-bold text-black/80 dark:text-slate-300'>{data.name}</h1>
                                        </div>
                                    </div>
                                    <p className='text-black/20 text-9xl font-serif absolute top-0 right-0'>"</p>  {/* ✅ added quote mark */}
                                </div>
                            </div>
                        ))}
                    </SliderComponent>
                </div>
            </div>
        </div>
    );
}

export default Testimonials;