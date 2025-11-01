import React from 'react'

const PageTitle = ({ title }: { title: string }) => {
  return (
    <section className="py-10 md:py-[112px] bg-linear relative overflow-hidden">
      {/* Optional subtle gradient overlay for extra depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20 pointer-events-none"></div>

      <h2 className="relative text-center font-extrabold text-3xl sm:text-4xl md:text-[40px] lg:text-[56px] xl:text-[60px] text-white leading-tight drop-shadow-lg">
        {title}
      </h2>
    </section>
  )
}

export default PageTitle
