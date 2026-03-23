import { NextRequest, NextResponse } from 'next/server'
import { Client } from '@notionhq/client'

const notion = new Client({ auth: process.env.NOTION_TOKEN })
const DB_ID = process.env.NOTION_DB_ID!

async function notifyByEmail(data: { name: string; email: string; phone: string; batch: string; commitment: string; intent: string }) {
  try {
    const { google } = await import('googleapis')
    const auth = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    )
    auth.setCredentials({ refresh_token: process.env.GOOGLE_REFRESH_TOKEN })
    const gmail = google.gmail({ version: 'v1', auth })

    const subject = `SideQuest signup — ${data.name}`
    const body = `New signup for The Side Quest — Bali May 2026

Name: ${data.name}
Email: ${data.email}
Phone: ${data.phone}
Batch preference: ${data.batch}
Commitment: ${data.commitment}
Excited about: ${data.intent || 'Not provided'}
Time: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })} IST

View all signups:
https://www.notion.so/${DB_ID.replace(/-/g, '')}`

    const message = [
      `From: don@metastart.in`,
      `To: don@metastart.in, sanjwho@wharton.upenn.edu`,
      `Subject: ${subject}`,
      `Content-Type: text/plain; charset=utf-8`,
      ``,
      body,
    ].join('\n')

    const encoded = Buffer.from(message).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
    await gmail.users.messages.send({ userId: 'me', requestBody: { raw: encoded } })
  } catch (e) {
    console.error('Email notification failed:', e)
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, email, phone, batch, commitment, intent } = await req.json()

    if (!name || !email || !phone || !batch || !commitment) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    await notion.pages.create({
      parent: { database_id: DB_ID },
      properties: {
        Name: { title: [{ text: { content: name } }] },
        Email: { email },
        Phone: { phone_number: phone },
        Batch: { select: { name: batch } },
        Commitment: { select: { name: commitment } },
        'Experience Intent': { rich_text: [{ text: { content: intent || '' } }] },
        'Submitted At': { date: { start: new Date().toISOString() } },
        Source: { select: { name: 'Website Form' } },
      },
    })

    await notifyByEmail({ name, email, phone, batch, commitment, intent: intent || '' })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Submit error:', err)
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 })
  }
}
