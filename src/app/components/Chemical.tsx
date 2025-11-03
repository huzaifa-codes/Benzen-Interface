import React from 'react';
import Hexagon from 'asset/img/hexagon-1.png';
import Hexagon1 from 'asset/img/hexagon-2.png';
import Hexagon2 from 'asset/img/hexagon-3.png';
import Benzene from 'asset/img/Benzene 1.png';
import Image from 'next/image';

const imgs = [Hexagon, Hexagon1, Hexagon2, Benzene];

const Chemical = () => {
  return (
    <section
      className="
        grid grid-cols-2 md:grid-cols-4
        section
        gap-[10px] md:gap-6
        px-4 sm:px-6 md:px-8 lg:px-12
      "
    >
      {imgs.map((img, index) => (
        <div
          key={index}
          className="
            rounded-secondary
            bg-primary
            py-6 px-6
            md:p-6 xl:px-[55px] xl:py-[43px]
            flex justify-center items-center
            transition-transform duration-300
            hover:scale-[1.03]
          "
        >
          {/* Mobile / small screens */}
          <div className="block md:hidden">
            <Image
              src={img}
              alt="Chemical element"
              width={97}
              height={111}
              quality={100}
              priority
              className="mx-auto object-contain w-[85px] h-[95px] sm:w-[90px] sm:h-[100px]"
            />
          </div>

          {/* Desktop / larger screens */}
          <div className="hidden md:block">
            <Image
              src={img}
              alt="Chemical element"
              width={120}
              height={130}
              quality={100}
              priority
              className="mx-auto object-contain w-[110px] h-[120px] lg:w-[130px] lg:h-[140px]"
            />
          </div>
        </div>
      ))}
    </section>
  );
};

export default Chemical;
