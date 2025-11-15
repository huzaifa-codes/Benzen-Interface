"use client";

import Image from "next/image";

const NFTCard = ({ sale, connected, approve, buy }) => {
    return (
        <div className="bg-[#F4F7EA] rounded-2xl p-5 shadow-sm border border-[#e6e6e6]">
            
            {/* Image Box */}
            <div className="w-full aspect-square relative rounded-xl overflow-hidden">
                <Image
                    src={`/nft/${sale.id}.png`} 
                    alt={sale.name}
                    fill
                    className="object-contain p-4"
                />
            </div>

            {/* Title & Tag */}
            <div className="flex justify-between items-center mt-4">
                <h2 className="font-semibold text-xl">{sale.name}</h2>
                <span className="border border-green-400 text-green-600 rounded-full px-3 py-1 text-sm">
                    #{sale.category}
                </span>
            </div>

            {/* Price */}
            <p className="text-lg font-semibold mt-1">
                100 BNZ
            </p>
            <p className="text-gray-500 text-sm">Creator Earnings 0%</p>

            {/* Buttons */}
            <div className="flex justify-between mt-4 gap-3">
                <button className="flex-1 py-3 bg-gradient-to-r from-green-500 to-green-300 text-white font-semibold rounded-xl">
                    Connect Wallet
                </button>
                <button className="flex-1 py-3 border border-green-500 text-green-600 font-semibold rounded-xl">
                    Add BNZ
                </button>
            </div>
        </div>
    );
};

export default NFTCard;
