import { NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Contact   from '@/lib/models/Contact.model'

export async function POST(req) {
  try {
    const body = await req.json()
    const { name, email, phone, subject, message } = body

    /* Basic validation */
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: 'Name, email and message are required.' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      )
    }

    await connectDB()

    await Contact.create({ name, email, phone, subject, message })

    return NextResponse.json(
      { success: true, message: 'Message received. We will get back to you soon.' },
      { status: 201 }
    )
  } catch (err) {
    console.error('Contact API error:', err)
    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}