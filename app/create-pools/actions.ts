'use server'
import { getServerSession } from 'next-auth'
import { redirect } from 'next/navigation'
import { authOptions } from '@/lib/auth'
import { campusNow } from '@/lib/campus-time'
import { prisma } from '@/lib/prisma'
import { TRANSPORTATION_TYPES } from '@/lib/transportation-types'

export type CreatePoolState = { error?: string }

const PAYMENT_TYPES = ['Cash', 'Venmo', 'Apple Pay', 'Zelle']

function text(formData: FormData, key: string) {
    const value = formData.get(key)
    return typeof value === 'string' ? value.trim() : ''
}

export async function createPoolAction(_previous: CreatePoolState, formData: FormData): Promise<CreatePoolState> {
    const session = await getServerSession(authOptions)
    if (!session?.user) {
        return { error: 'Please sign in with your Swarthmore account to create a pool.' }
    }

    const name = text(formData, 'name')
    const destination = text(formData, 'destination')
    const meetingPlace = text(formData, 'meetingPlace')
    const transportationType = text(formData, 'transportType')
    const paymentType = text(formData, 'payment')
    const meetingInstructions = text(formData, 'directions')
    const availableSeats = Number(text(formData, 'seats'))
    // The picker sends campus wall-clock time with no zone. Store it as if it were
    // UTC (and show it as UTC) so it does not depend on where the server runs.
    const meetingTime = new Date(`${text(formData, 'date')}Z`)

    if (!name || name.length > 100) return { error: 'Give your pool a name (up to 100 characters).' }
    if (!destination || destination.length > 255) return { error: 'Enter a destination (up to 255 characters).' }
    if (!meetingPlace || meetingPlace.length > 255) return { error: 'Enter a meeting location (up to 255 characters).' }
    if (Number.isNaN(meetingTime.getTime())) return { error: 'Choose a date and time.' }
    if (meetingTime < campusNow()) return { error: 'Choose a date and time in the future.' }
    if (!TRANSPORTATION_TYPES.some((type) => type === transportationType)) return { error: 'Choose a transport type.' }
    if (!Number.isInteger(availableSeats) || availableSeats < 1 || availableSeats > 8) return { error: 'Available seats must be a whole number from 1 to 8.' }
    if (!PAYMENT_TYPES.includes(paymentType)) return { error: 'Choose a payment method.' }
    // `String` columns are VARCHAR(191) in MySQL.
    if (meetingInstructions.length > 191) return { error: 'Meeting directions must be 191 characters or fewer.' }

    try {
        await prisma.carpool.create({
            data: {
                name,
                destination,
                meetingTime,
                transportationType,
                availableSeats,
                meetingPlace,
                paymentType,
                meetingInstructions,
            },
        })
    } catch (error) {
        console.error('error creating carpool:', error)
        return { error: 'Could not create the pool. Please try again.' }
    }

    redirect('/search-pools')
}
