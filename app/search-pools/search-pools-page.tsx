"use client"
import CarpoolCard from "@/components/CarpoolCard";
import SCCSBox from "@/components/SCCSBox";
import PoolDetailsDialog from "@/components/PoolDetailsDialog";
import { formatDate, formatTime } from "@/lib/pool-format";
import { filterPoolsByDate, filterPoolsByDestination, filterPoolsByTransportation } from "@/lib/pool-search";
import { TRANSPORTATION_TYPES } from "@/lib/transportation-types";
import Link from "next/link";
import { useState } from "react";
import type { Carpool } from "@prisma/client";


const displayTypes = ["list", "grid"];


export default function Pools(props: {carpools:Carpool[]}){

    const [displayTypeIndex, setDisplayTypeIndex] = useState(0);
    const [selectedPoolId, setSelectedPoolId] = useState<number | null>(null);
    const [destinationQuery, setDestinationQuery] = useState("");
    const [departureDate, setDepartureDate] = useState("");
    const [transportationType, setTransportationType] = useState("");
    const filteredPools = filterPoolsByTransportation(
        filterPoolsByDate(
            filterPoolsByDestination(props.carpools, destinationQuery),
            departureDate,
        ),
        transportationType,
    );
    const selectedPool = props.carpools.find((pool) => pool.id === selectedPoolId);

    function toggleDisplayType(){
        setDisplayTypeIndex((displayTypeIndex + 1) % displayTypes.length);
    }

    const data = filteredPools.map(function(p){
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
            <div className="mx-auto w-[88vw] mt-6">
                <label htmlFor="destination-search" className="block text-lg mb-2">Search by destination</label>
                <div className="flex gap-2">
                    <input
                        id="destination-search"
                        type="search"
                        value={destinationQuery}
                        onChange={(event) => setDestinationQuery(event.target.value)}
                        placeholder="e.g. PHL Airport"
                        className="min-w-0 flex-1 rounded border border-black bg-card-bg px-3 py-2"
                    />
                    {destinationQuery && (
                        <button type="button" onClick={() => setDestinationQuery("")}
                            className="rounded border border-black bg-card-bg px-4 py-2 hover:bg-accent">
                            Clear
                        </button>
                    )}
                </div>
                <div className="mt-4">
                    <label htmlFor="departure-date" className="block text-lg mb-2">Departure date</label>
                    <div className="flex gap-2">
                        <input
                            id="departure-date"
                            type="date"
                            value={departureDate}
                            onChange={(event) => setDepartureDate(event.target.value)}
                            className="rounded border border-black bg-card-bg px-3 py-2"
                        />
                        {departureDate && (
                            <button type="button" onClick={() => setDepartureDate("")}
                                className="rounded border border-black bg-card-bg px-4 py-2 hover:bg-accent">
                                Clear date
                            </button>
                        )}
                    </div>
                </div>
                <div className="mt-4">
                    <label htmlFor="transportation-filter" className="block text-lg mb-2">Transportation type</label>
                    <select
                        id="transportation-filter"
                        value={transportationType}
                        onChange={(event) => setTransportationType(event.target.value)}
                        className="rounded border border-black bg-card-bg px-3 py-2"
                    >
                        <option value="">All transportation types</option>
                        {TRANSPORTATION_TYPES.map((type) => <option key={type}>{type}</option>)}
                    </select>
                </div>
            </div>
                        
            <div className={`flex flex-wrap items-center ${displayTypeIndex == 0 ? "flex-col" : "flex-row gap-[80px]"} mt-[40px]`}>
            {data.length ? data : (
                <div className="text-center text-2xl md:text-3xl py-12" role="status">
                    {(destinationQuery.trim() || departureDate || transportationType) && props.carpools.length > 0 ? (
                        <>No pools match your filters.</>
                    ) : (
                        <>No pools yet. <Link href="/create-pools" className="underline">Create the first one</Link>.</>
                    )}
                </div>
            )}
            </div>
            {selectedPool && <PoolDetailsDialog pool={selectedPool} onClose={() => setSelectedPoolId(null)} />}
        </>
    )
}
