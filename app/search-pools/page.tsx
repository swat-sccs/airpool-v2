import Pools from "./search-pools-page";
import { prisma } from "@/lib/prisma";

// Reads the database on every request, so never prerender at build time.
export const dynamic = "force-dynamic";


export default async function SearchPoolsPage(){
    
    const pools = await prisma.carpool.findMany({ orderBy: { meetingTime: "asc" } });
    return (
        <Pools carpools={pools}/> 
    )
}