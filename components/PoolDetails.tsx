import type { Carpool } from '@prisma/client';
import { formatDate, formatTime } from '@/lib/pool-format';

function displayValue(value: string) {
    return value.trim() || 'Not specified';
}

export default function PoolDetails({ pool, titleId }: { pool: Carpool; titleId: string }) {
    const details = [
        { label: 'Destination', value: displayValue(pool.destination) },
        { label: 'Departure', value: `${formatDate(pool.meetingTime)}\n${formatTime(pool.meetingTime)}` },
        { label: 'Meeting location', value: displayValue(pool.meetingPlace) },
        { label: 'Transportation', value: displayValue(pool.transportationType) },
        { label: 'Available seats', value: String(pool.availableSeats) },
        { label: 'Payment', value: displayValue(pool.paymentType) },
    ];

    return (
        <div className="min-w-0">
            <h2 id={titleId} className="text-2xl md:text-3xl font-semibold break-words leading-[1.25] pr-10">
                {pool.name.trim() || displayValue(pool.destination)}
            </h2>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4 mt-5 border-t border-primary/20 pt-5">
                {details.map(({ label, value }) => (
                    <div key={label} className="min-w-0">
                        <dt className="text-sm text-gray-600 mb-1">{label}</dt>
                        <dd className="text-lg leading-[1.4] whitespace-pre-line break-words">{value}</dd>
                    </div>
                ))}
            </dl>
            <div className="mt-5 pt-5 border-t border-primary/20">
                <h3 className="text-sm text-gray-600 mb-1">Meeting instructions</h3>
                <p className="text-lg leading-[1.4] whitespace-pre-wrap break-words">{displayValue(pool.meetingInstructions)}</p>
            </div>
        </div>
    );
}
