  "use client";

import Image from "next/image";
import React from "react";

interface SaleInfo {
    id: number;
    name: string;
    price: bigint;
    category: string;
}

interface LoadingState {
    loading: boolean;
    id?: number;
}

interface NFTCardProps {
    sale: SaleInfo;
    connected: boolean;
    approve: {
        loading: boolean;
        setLoading: (v: boolean) => void;
    };
    buy: {
        loading: boolean;
        id: number;
        setLoading: (v: LoadingState) => void;
    };
}

const NFTCard: React.FC<NFTCardProps> = ({ sale }) => {
    return (
        <div className="bg-[#F4F7EA] rounded-2xl p-5 shadow-sm border border-[#e6e6e6]">
            
            <div className="w-full aspect-square relative rounded-xl overflow-hidden">
                <Image
                    src={`/nft/${sale.id}.png`}
                    alt={sale.name}
                    fill
                    className="object-contain p-4"
                />
            </div>

            <div className="flex justify-between items-center mt-4">
                <h2 className="font-semibold text-xl">{sale.name}</h2>
                <span className="border border-green-500 text-green-600 rounded-full px-3 py-1 text-sm">
                    #{sale.category}
                </span>
            </div>

            <p className="text-lg font-semibold mt-1">100 BNZ</p>
            <p className="text-gray-500 text-sm">Creator Earnings 0%</p>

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
