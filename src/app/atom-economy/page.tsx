'use client'

import React from 'react'
import Image from 'next/image'
import PageTitle from '../components/PageTitle'
import MoleculeDetail from '../components/MoleculeDetail'
import Article from '../components/Article'
import Card from '../components/Card'

import AspirinAtom from 'asset/img/aspirin-atom.png'
import Synthesising from 'asset/img/synthesising-aspirin.png'
import KeyFact from 'asset/img/key-fact.png'

import { ATOM_QUESTIONS } from '../constant'
import Video from 'app/components/Video'
 
const AtomEconomy = () => {
  return (
    <>
      <PageTitle title="Atom economy simplified" />

      {/* Section: Molecule Detail */}
      <section className="section">
        <MoleculeDetail
          img={AspirinAtom}
          content={
            <div className="max-w-[509px]">
              <p className="font-bold text-2xl md:text-[40px] mb-8 text-center xl:text-left w-full">
                What about more detail
                <br />
                on Aspirin atom economy
              </p>
              <p className="font-medium text-base text-center xl:text-left">
                Aspirin, also known as acetylsalicylic acid, has a molar mass (Mr) of 180.17 g/mol.
                Below is a simplified overview of how atom economy is calculated for its synthesis.
              </p>
            </div>
          }
        />
      </section>

  


      {/* Section: Green Chemistry & Atom Economy */}
      <section className="section">
        <Article
          title={
            <>
              What is Green Chemistry and
              <br />
              what is Atom Economy?
            </>
          }
          content1={
            <article className="desc xl:w-[588px]">
              Green chemistry focuses on efficient and sustainable reactions that minimize waste.
              One key principle is <strong>atom economy</strong>, which measures how much of the
              reactant atoms end up in the desired final product.
            </article>
          }
          content2={
            <article className="desc xl:w-[588px]">
              A higher atom economy means fewer by-products and a more resource-efficient process.
              It’s a simple way to assess how effectively raw materials are converted into useful output.
            </article>
          }
        />

        <div className="my-5 md:my-10 w-full h-[2px] bg-linear"></div>
        <div className="flex flex-col gap-6">
          <Image src={Synthesising} alt="Synthesis of aspirin" priority />
          <Image src={KeyFact} alt="Key fact about atom economy" priority />
        </div>
      </section>

      {/* Section: Atom Economy Calculation */}
      <section className="section">
        <Article
          title={
            <>
              Calculating the <br />
              atom economy of aspirin
            </>
          }
          content1={
            <article className="desc xl:w-[588px]">
              Molar mass of acetic acid = 60 g/mol  
              <br />
              Molar mass of aspirin = 180 g/mol  
              <br />
              Total molar mass of reactants = 240 g/mol  
              <br />
              <br />
              Atom economy = (180 / 240) × 100 = <strong>75%</strong>  
              <br />
              <br />
              This means 75% of the reactant atoms are present in the final product,
              making it a reasonably efficient reaction.
            </article>
          }
          content2={
            <article className="desc xl:w-[588px]">
              The by-product, acetic acid, can still be reused or sold for other chemical processes,
              further improving overall material efficiency.
            </article>
          }
        />
      </section>

      {/* Section: FAQ */}
      <section className="section">
        <h3 className="text-center text-2xl md:text-[40px] font-bold mb-12">
          Any Questions? <span className="text-primary">Find Here</span>
        </h3>
        <div className="flex flex-col gap-4">
          {ATOM_QUESTIONS.map((item) => (
            <Card {...item} key={item.title} />
          ))}
        </div>
      </section>
    </>
  )
}

export default AtomEconomy
