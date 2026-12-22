import Pools from "./search-pools-page";
import { prisma } from "@/lib/prisma";

// Reads the database on every request, so never prerender at build time.
export const dynamic = "force-dynamic";


export default async function SearchPoolsPage(){
    // Meeting times are campus wall-clock times stored as UTC, so compare them with
    // the current campus time written the same way ("sv-SE" formats as ISO).
    const campusNow = new Date().toLocaleString("sv-SE", { timeZone: "America/New_York" });
    const pools = await prisma.carpool.findMany({
        where: { meetingTime: { gte: new Date(campusNow.replace(" ", "T") + "Z") } },
        orderBy: { meetingTime: "asc" },
    });
    return (
        <Pools carpools={pools}/> 
    )
}