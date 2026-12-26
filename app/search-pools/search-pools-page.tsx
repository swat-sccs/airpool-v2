"use client"
import CarpoolCard from "@/components/CarpoolCard";
import SCCSBox from "@/components/SCCSBox";
import PoolDetailsDialog from "@/components/PoolDetailsDialog";
import { formatDate, formatTime } from "@/lib/pool-format";
import Link from "next/link";
import { useState } from "react";
import type { Carpool } from "@prisma/client";


const displayTypes = ["list", "grid"];


export default function Pools(props: {carpools:Carpool[]}){

    const [displayTypeIndex, setDisplayTypeIndex] = useState(0);
    const [selectedPoolId, setSelectedPoolId] = useState<number | null>(null);
    const selectedPool = props.carpools.find((pool) => pool.id === selectedPoolId);

    function toggleDisplayType(){
        setDisplayTypeIndex((displayTypeIndex + 1) % displayTypes.length);
    }

    const data = props.carpools.map(function(p){
        const paymentTypes = p.paymentType ? [p.paymentType] : [];
        return <CarpoolCard key={p.id} isDotBlue={true} destination={p.destination} vehicleType={p.transportationType} paymentMethods={paymentTypes} seatCount={p.availableSeats} time={formatTime(p.meetingTime)} date={formatDate(p.meetingTime)} displayType={displayTypes[displayTypeIndex]} onOpen={() => setSelectedPoolId(p.id)} />
    })

    return (
        <>
            <div className="flex justify-end px-4 md:px-[6vw] mt-4">
                <button onClick={toggleDisplayType} aria-pressed={displayTypeIndex === 1} className="px-4 py-2 rounded-slight border border-black bg-card-bg hover:bg-accent text-lg">
                    {displayTypeIndex === 0 ? "Show as grid" : "Show as list"}
                </button>
            </div>
            <div className="mt-[25px]">
                <SCCSBox extraClasses="w-[88vw]" contents={"Search Pools"} />
            </div>
                        
            <div className={`flex flex-wrap items-center ${displayTypeIndex == 0 ? "flex-col" : "flex-row gap-[80px]"} mt-[40px]`}>
            {data.length ? data : (
                <div className="text-center text-2xl md:text-3xl py-12">
                    No pools yet. <Link href="/create-pools" className="underline">Create the first one</Link>.
                </div>
            )}
            </div>
            {selectedPool && <PoolDetailsDialog pool={selectedPool} onClose={() => setSelectedPoolId(null)} />}
        </>
    )
}