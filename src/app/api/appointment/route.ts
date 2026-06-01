import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    // Save to database
    const { error } = await supabase
      .from('appointments')
      .insert([
        {
          name: body.name,
          phone: body.phone,
          email: body.email || null,
          treatment: body.treatment || null,
          preferred_date: body.preferred_date || null,
          message: body.message || null,
          submission_time_ist: body.submission_time_ist,
          status: 'new',
        },
      ])

    if (error) {
      console.error('[Supabase Error]', error)

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      )
    }

    // Send notification email
    await resend.emails.send({
      from: 'onboarding@resend.dev',
      to: 'webknotdigital.in@gmail.com',
      subject: `New Appointment Request - ${body.name}`,
      html: `
        <h2>New Appointment Request</h2>

        <p><strong>Name:</strong> ${body.name}</p>
        <p><strong>Phone:</strong> ${body.phone}</p>
        <p><strong>Email:</strong> ${body.email || 'Not provided'}</p>
        <p><strong>Treatment:</strong> ${body.treatment || 'Not specified'}</p>
        <p><strong>Preferred Date:</strong> ${body.preferred_date || 'Not specified'}</p>
        <p><strong>Message:</strong> ${body.message || 'No message'}</p>
        <p><strong>Submission Time:</strong> ${body.submission_time_ist}</p>
      `,
    })

    return NextResponse.json({
      success: true,
    })
  } catch (err) {
    console.error('[Appointment API Error]', err)

    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}