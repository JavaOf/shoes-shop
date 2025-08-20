import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import { BannerContent } from './components';
import background from './images/background.jpg';
import './Banner.sass';
import 'swiper/scss';

export const Banner = () => {
    const bannerArr = [
        {
            id: 1,
            background: background,
            popular: "Nike product of the year",
            content: {
                name: "NIKE AIR MAX",
                description: "Nike introducing the new air max for everyone's comfort",
                images: [
                    background,
                    background
                ]
            }
        }
    ]

    return (
        <section className="banner">
            <Swiper
                spaceBetween={0}
                slidesPerView={1}
            >
                {bannerArr?.map((item) => {
                    return (
                        <SwiperSlide key={item?.id}>
                            <BannerContent {...item} />
                        </SwiperSlide>
                    )
                })}
            </Swiper>
        </section>
    )
}
