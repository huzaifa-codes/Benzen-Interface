import React from 'react';
import TransactionSocial from '../TransactionSocial';

const Transaction = () => {
  return (
    <section className="mb-32 px-6 lg:px-0 flex flex-col items-center text-center relative">


      <h4 className="relative font-extrabold text-[28px] sm:text-3xl md:text-[40px] lg:text-[48px] leading-snug mb-8 text-primary ">
        Is a Transaction Like a Reaction?
      </h4>

      <p className="relative mx-auto max-w-[720px] text-sm sm:text-base md:text-lg text-gray-700 dark:text-gray-300 mb-12 leading-relaxed md:leading-8">
        Yes, I have linked the two words as both have &quot;a step&quot; to make a reaction
        or transaction. BNZ has a buy and burn function, therefore, when you buy it&apos;s
        like a reaction with a certain atom economy. On the other hand, when you sell, you
        own a by-product of crude oil. As a result, there is no sell and burn function.
        Furthermore, when you buy it&apos;s a reaction and when you sell it&apos;s a
        transaction.
      </p>

      <div className="flex justify-center gap-6 relative z-10">
        <TransactionSocial />
      </div>
    </section>
  );
};

export default Transaction;
