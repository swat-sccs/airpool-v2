//takes inputted name, creates new user, returns created row

import { getServerSession } from 'next-auth'
import { NextRequest, NextResponse } from 'next/server' //Next objects for API routes
import { authOptions } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(req: NextRequest) { //HTTP method POST = send data to serve, function runs on POST request
  // Only signed-in Swarthmore users may create rows.
  const session = await getServerSession(authOptions)
  if (!session?.user) return NextResponse.json({ error: 'Sign in required' }, { status: 401 })

  const body = await req.json().catch(() => null) //wait for request, analyze request as JSON (type for sending data b/w client & server)
  const name = typeof body?.name === 'string' ? body.name.trim() : ''
  if (!name || name.length > 255) return NextResponse.json({ error: 'Name must be 1-255 characters' }, { status: 400 })

  const user = await prisma.user.create({ //insert new row into User table
    data: { name, studentId: 100 } //data: what cols to set (TODO: real student id from the session)
  })
  return NextResponse.json(user) //send back created user as JSON, front-end can access name, studentID, etc.
}
