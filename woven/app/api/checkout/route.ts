import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  // Guard: skip Stripe import if keys aren't set (e.g. during build)
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: 'Stripe is not configured. Add STRIPE_SECRET_KEY to your environment.' },
      { status: 500 },
    )
  }

  const { stripe } = await import('@/lib/stripe')

  const body = await req.json() as {
    message: string
    color: string
    colorLabel: string
  }

  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'

  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [
      {
        price_data: {
          currency: 'eur',
          unit_amount: 3400, // €34.00
          product_data: {
            name: 'Woven Secret Shirt',
            description: `Colour: ${body.colorLabel} · Organic cotton · QR-encoded secret inside`,
            images: ['https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=800&q=80'],
          },
        },
        quantity: 1,
      },
    ],
    metadata: {
      secret_message: body.message.slice(0, 500), // Stripe metadata limit
      shirt_color: body.color,
    },
    success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url:  `${appUrl}/#create`,
    shipping_address_collection: {
      allowed_countries: [
        'AT','BE','BG','CY','CZ','DE','DK','EE','ES','FI',
        'FR','GR','HR','HU','IE','IT','LT','LU','LV','MT',
        'NL','PL','PT','RO','SE','SI','SK','GB','US','CA','AU',
      ],
    },
    custom_fields: [
      {
        key: 'size',
        label: { type: 'custom', custom: 'Shirt size' },
        type: 'dropdown',
        dropdown: {
          options: [
            { label: 'XS', value: 'xs' },
            { label: 'S',  value: 's'  },
            { label: 'M',  value: 'm'  },
            { label: 'L',  value: 'l'  },
            { label: 'XL', value: 'xl' },
            { label: '2XL', value: '2xl' },
            { label: '3XL', value: '3xl' },
          ],
        },
      },
    ],
    phone_number_collection: { enabled: false },
  })

  return NextResponse.json({ url: session.url })
}
