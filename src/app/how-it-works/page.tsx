'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter } from 'next/navigation'

import Deflationary from 'asset/img/deflationary.png'
import FinalVideo from 'asset/img/final-video.png'
import FinalVideoDesktop from 'asset/img/final-video-desktop.jpeg'
import Kevlar from 'asset/img/kevlar.png'
import Nylon from 'asset/img/nylon.png'
import Slice from 'asset/img/Slice 1.png'

import Article from '../components/Article'
import Card from '../components/Card'
import ChemicalCard from '../components/HowItWorks/ChemicalCard'
import GreenCard from '../components/HowItWorks/GreenCard'
import OutlineButton from '../components/OutlineButton'
import PageTitle from '../components/PageTitle'
import TransactionSocial from '../components/TransactionSocial'

import { BNZ_FEATURES, BTN_GROUP, HOWITWORK_QUESTIONS } from '../constant'

const Video = dynamic(() => import('app/components/Video'), { ssr: false })

const HowItWork = () => {
  const router = useRouter()

  return (
    <>
      <PageTitle title="How BNZ works" />

      {/* Section 1: BNZ Concept with Chart */}
      <section className="section">
        {/* Keep the Chart Section */}
                <Article
          title={
            <>
              <span className="text-primary">BNZ</span> enables you to buy coins <br className="hidden md:inline" />
              while being deflationary.
            </>
          }
          content1={
            <article>
              <p className="desc whitespace-normal xl:w-[588px]">
                BNZ (Delocalised) represents a deflationary model inspired by natural and industrial processes of balance and efficiency.
                It is built around the concept of <strong>Atom Economy</strong> — maximizing the utility of every input while minimizing waste.
                <br />
                <br />
                In traditional systems, inefficiency and intermediaries lead to loss of value. BNZ removes these inefficiencies using a peer-to-peer mechanism that replaces centralized middlemen.
                It promotes knowledge, education, and innovation — not profit-sharing or speculative profit from others' work.
                All proceeds from patented innovations will go to charities improving education and research accessibility.
              </p>
            </article>
          }
          content2={
            <article className="desc xl:w-[588px]">
              Delocalised (BNZ) itself is not a pharmaceutical or financial product — it’s an educational and conceptual link between chemistry, materials science, and sustainable economic design.
              The chart below represents the <strong>deflationary</strong> nature of BNZ, showing how value can be preserved through balanced reactions and efficient systems.
            </article>
          }
        />

        <div className="bg-primary xl:px-[123px] rounded-secondary mt-12">
          <Image src={Deflationary} alt="Deflationary" className="w-full h-auto" />
        </div>
      </section>

      {/* Section 2: Delocalised and Textiles */}
      <section className="section">
        <Article
          title={
            <>
              <span className="text-primary">Delocalised</span> is related to textiles
            </>
          }
         content1={
  <article>
    <p className="desc whitespace-normal xl:w-[588px] mb-6">
      The connection between Delocalised and textiles lies in its derivatives.
      Compounds derived from Delocalised are used to produce monomers like aniline and cyclohexane,
      which are essential for creating fibers such as <strong>Nylon</strong> and <strong>Kevlar</strong>.
    </p>

    <p className="desc whitespace-normal xl:w-[588px] mb-6">
      Nylon is a versatile synthetic fiber used in clothing, luggage, and high-strength materials.
    </p>

    <p className="desc whitespace-normal xl:w-[588px] mb-6">
      Kevlar, on the other hand, is a high-tensile polymer used in protective armor, aerospace,
      and marine composites.
    </p>

    <p className="desc whitespace-normal xl:w-[588px]">
      These materials show how Delocalised chemistry powers innovation — transforming simple aromatic
      structures into life-saving and high-performance products.
    </p>
  </article>
}

          content2={<></>}
        />

        <div className="mt-12 flex justify-center xl:justify-between items-center xl:flex-nowrap flex-wrap xl:gap-6 gap-10">
          <ChemicalCard color img={Kevlar} name="Kevlar synthesis" />
          <ChemicalCard color img={Nylon} name="Nylon 6 synthesis" />
        </div>
      </section>

      {/* Section 3: Video */}
      <section className="section">
        <Video poster={FinalVideo.src} url="https://youtu.be/fCLwNqdWsYs" className="md:hidden block" />
        <Video poster={FinalVideoDesktop.src} url="https://youtu.be/fCLwNqdWsYs" className="hidden md:block" />
        <div className="flex justify-center items-center gap-3 flex-wrap mt-6">
          {BTN_GROUP.map((btn) => (
            <OutlineButton key={btn.label} label={btn.label} className="font-bold" onClick={() => router.push(btn.link)} />
          ))}
        </div>
      </section>

      {/* Section 4: Features */}
      <section className="section lg:py-10 flex flex-col gap-3">
        {BNZ_FEATURES.map((item) => (
          <GreenCard key={item.title} img={item.img} title={item.title} content={item.content} />
        ))}
      </section>

      {/* Section 5: FAQ */}
      <section className="section">
        <h3 className="text-center text-2xl md:text-[40px] font-bold mb-6">
          Any Questions? <span className="text-primary">Find Here</span>
        </h3>
        <p className="max-w-[551px] text-center mx-auto mb-12">
          Find out key information about Delocalised — including its natural presence in forest fires, volcanoes, crude oil, gasoline, and even cigarette smoke.
        </p>
        <div className="flex flex-col gap-4">
          {HOWITWORK_QUESTIONS.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </div>
      </section>

      {/* Section 6: Rewards */}
      <section className="p-6 xl:px-[20px] xl:py-40">
  <div className="bg-linear rounded-primary lg:h-[320px] w-full relative flex flex-col items-center 
                  px-12 py-20 lg:py-[100px]"> 
    {/* ↑ increased padding to push text downward */}

    <h3 className="text-white text-3xl lg:text-[56px] font-bold mb-4 text-center relative z-10">
      BNZ rewards common sense
    </h3>

    <p className="text-xl font-medium lg:max-w-[782px] text-white text-center relative z-10">
      You are completely responsible for your decisions. Always read disclaimers, do your own research,
      and never expect profit from others' work. BNZ exists to promote rational thought,
      education, and awareness — not speculation.
    </p>

    <Image
      src={Slice}
      alt="BNZ background"
      className="absolute inset-0 w-full h-full object-cover z-0"
    />
  </div>
</section>


      {/* Section 7: Transaction vs Reaction */}
      <section className="mb-20 px-6 lg:px-0">
        <h4 className="font-bold text-2xl md:text-[40px] leading-tight mb-6 text-center">
          What&apos;s the difference between <br />
          transaction and reaction?
        </h4>
        <p className="lg:mx-auto max-w-[703px] text-center font-normal text-base mb-10">
          Both a transaction and a reaction involve a transformation — one economic, one chemical.
          BNZ’s buy and burn function is like a reaction with a certain atom economy; when you buy, you participate in that reaction.
          Selling, on the other hand, represents a transaction — an output of that system without a burn function.
        </p>
        <TransactionSocial />
      </section>
    </>
  )
}

export default HowItWork
