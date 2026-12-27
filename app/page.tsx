import SCCSBox from '@/components/SCCSBox'
import PoolCardGrouping from '@/components/PoolCardGrouping'
import Link from 'next/link'
import { campusNow } from '@/lib/campus-time'
import { prisma } from '@/lib/prisma'

// Reads the database on every request, so never prerender at build time.
export const dynamic = 'force-dynamic'

export default async function Home() {

  const mainButtonsClass = "w-[317px] md:w-[532px] transition duration-[0.2s] scale-100 hover:scale-[1.01]";

  const joinPoolButton = (
    <Link href="/search-pools">
      <button className={mainButtonsClass}> 
        Join a Pool
      </button>
    </Link>
  );

  const createPoolButton = (
    <Link href="/create-pools">
      <button className={mainButtonsClass}> 
        Create Pool
      </button>
    </Link>
  );

      const poolsOrdered = await prisma.carpool.findMany({
        where: { meetingTime: { gte: campusNow() } },
        orderBy: {
          id: 'desc',
        },
        take: 3,
      })

  const data: string[] = [];
  for (let i = 0; i < poolsOrdered.length; i++){
    data.push(poolsOrdered[i].destination)
  }

  return (
    <>
      <div className="text-center mt-[44px]">
        <div className="text-[85px] md:text-[125px]">AirPool</div>
        <div className="text-[24px] md:text-[30px] mt-[3px] ml-[208px] md:ml-[342px] mb-[10px]">by SCCS</div>
      </div>

      <div className='mt-[16px]'>
        <SCCSBox extraClasses={mainButtonsClass} contents={[joinPoolButton, createPoolButton]} />
      </div>

      <div className="flex flex-row flex-wrap justify-between mt-[9vh] gap-[30px] md:gap-[40px] lg:gap-[70px] mb-[32px]">
        <PoolCardGrouping header={"Common Pools"} contents={["A", "B", "C"]}/>
        {data.length > 0 ? (
          <PoolCardGrouping header={"Recent Pools"} contents={data}/>
        ) : (
          <div className="mx-auto text-center">
            <h2 className="text-[35px] md:text-[42px] lg:text-[60px]">Recent Pools</h2>
            <p className="text-lg">No upcoming pools yet.</p>
          </div>
        )}
      </div>
    </>
  )
}
