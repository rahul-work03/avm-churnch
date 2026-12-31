import { NextRequest, NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@/payload.config'
import crypto from 'node:crypto'
import { createInstamojoPaymentRequest } from '@/lib/instamojo'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { items, customer } = body

    if (!items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Your shopping cart is empty.' },
        { status: 400 }
      )
    }

    const resolvedName = (
      customer?.name?.trim() ||
      [customer?.firstName, customer?.lastName].filter(Boolean).join(' ').trim() ||
      customer?.fullName?.trim() ||
      customer?.email?.split('@')[0] ||
      ''
    )

    const resolvedEmail = (customer?.email || '').trim().toLowerCase()
    const resolvedPhone = (customer?.phone || '').toString().trim()

    if (!resolvedName || !resolvedEmail || !resolvedPhone) {
      return NextResponse.json(
        { success: false, message: 'Please provide your full name, email address, and mobile phone number.' },
        { status: 400 }
      )
    }

    if (resolvedName.length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid full name (at least 2 characters).' },
        { status: 400 }
      )
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    if (!emailRegex.test(resolvedEmail)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address (e.g. name@example.com).' },
        { status: 400 }
      )
    }

    const cleanPhone = resolvedPhone.replace(/\D/g, '')
    const countryCode = (customer?.countryCode || '+91').toString().trim()
    const selectedCountry = (customer?.country || 'India').trim().toLowerCase()
    const isIndia = countryCode === '+91' || selectedCountry === 'india'

    if (isIndia) {
      if (cleanPhone.length !== 10) {
        return NextResponse.json(
          { success: false, message: 'Please provide a valid 10-digit mobile number.' },
          { status: 400 }
        )
      }
      if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
        return NextResponse.json(
          { success: false, message: 'Please provide a valid 10-digit Indian mobile number starting with 6, 7, 8, or 9.' },
          { status: 400 }
        )
      }
    } else {
      if (cleanPhone.length < 6 || cleanPhone.length > 15) {
        return NextResponse.json(
          { success: false, message: 'Please provide a valid phone number (between 6 and 15 digits).' },
          { status: 400 }
        )
      }
    }

    const rawPincode = (customer?.pincode || '').toString().trim()
    if (selectedCountry === 'india' && rawPincode) {
      const cleanPin = rawPincode.replace(/\D/g, '')
      if (cleanPin.length !== 6 || cleanPin === '000000') {
        return NextResponse.json(
          { success: false, message: 'Please provide a valid 6-digit postal PIN code.' },
          { status: 400 }
        )
      }
    }

    const rawNotes = (customer?.deliveryNotes || customer?.message || '').toString()
    if (rawNotes.length > 500) {
      return NextResponse.json(
        { success: false, message: 'Additional notes or message cannot exceed 500 characters.' },
        { status: 400 }
      )
    }

    const payload = await getPayload({ config })

    // Verify prices against the database to prevent client-side tampering
    const numericIds = items
      .map((it: any) => Number(it.id))
      .filter((n: number) => !isNaN(n) && n > 0)
    const slugs = items.map((it: any) => it.slug).filter(Boolean)
    let verifiedDocs: any[] = []

    try {
      const orConditions: any[] = []
      if (numericIds.length > 0) orConditions.push({ id: { in: numericIds } })
      if (slugs.length > 0) orConditions.push({ slug: { in: slugs } })

      const productsQuery = await payload.find({
        collection: 'products',
        where: orConditions.length > 0 ? { or: orConditions } : undefined,
        limit: 100,
        depth: 1,
      })
      verifiedDocs = productsQuery.docs || []
    } catch (e) {
      console.warn('Could not query database products for verification, using provided items:', e)
    }

    // Build verified order items list
    let calculatedSubtotal = 0
    let calculatedShipping = 0
    const verifiedOrderItems = items.map((cartItem: any) => {
      const dbMatch = verifiedDocs.find(
        (doc: any) =>
          String(doc.id) === String(cartItem.id) ||
          (doc.slug && cartItem.slug && doc.slug === cartItem.slug)
      )
      const unitPrice = dbMatch ? Number(dbMatch.salePrice) : Number(cartItem.price) || 0
      const unitShippingFee = dbMatch
        ? Math.max(0, Number(dbMatch.shippingFee) || 0)
        : Math.max(0, Number(cartItem.shippingFee) || 0)
      const quantity = Math.max(1, Math.floor(Number(cartItem.quantity) || 1))
      const totalPrice = unitPrice * quantity
      calculatedSubtotal += totalPrice
      calculatedShipping += unitShippingFee * quantity

      return {
        productId: String(dbMatch?.id || cartItem.id),
        title: dbMatch?.title || cartItem.title || 'Spiritual Resource',
        slug: dbMatch?.slug || cartItem.slug || '',
        quantity,
        unitPrice,
        shippingFee: unitShippingFee,
        totalPrice,
        image: cartItem.image || '',
      }
    })

    const calculatedTotal = calculatedSubtotal + calculatedShipping

    if (calculatedTotal <= 0) {
      return NextResponse.json(
        { success: false, message: 'Invalid total order amount.' },
        { status: 400 }
      )
    }

    const orderNumber = 'ANM-' + crypto.randomBytes(3).toString('hex').toUpperCase()
    const primaryItemTitle = verifiedOrderItems.map((i: any) => i.title).join(', ').slice(0, 100)
    const totalUnits = verifiedOrderItems.reduce((acc: number, it: any) => acc + it.quantity, 0)

    // Construct full shipping address string for legacy and display
    const formattedAddress = [
      customer.address,
      customer.landmark ? `Landmark: ${customer.landmark}` : '',
    ]
      .filter(Boolean)
      .join(', ')

    const shippingAddress = formattedAddress.trim() || customer.address?.trim() || 'Address to be confirmed'
    const city = customer.city?.trim() || 'N/A'
    const state = customer.state?.trim() || 'Punjab'
    const pincode = customer.pincode?.trim() || '000000'
    const country = customer.country?.trim() || 'India'

    // Collect known customer fields
    const knownCustomerKeys = new Set([
      'name', 'firstName', 'lastName', 'email', 'phone', 'address', 'landmark', 'city', 'state', 'pincode', 'country', 'deliveryNotes', 'message'
    ])
    const additionalCustomerDetails: Record<string, any> = {}
    for (const [key, val] of Object.entries(customer)) {
      if (!knownCustomerKeys.has(key)) {
        additionalCustomerDetails[key] = val
      }
    }

    // 1. Create Order in Payload DB with status 'pending_payment'
    const newOrder = await payload.create({
      collection: 'orders' as any,
      data: {
        orderNumber,
        items: verifiedOrderItems,
        productTitle: primaryItemTitle,
        quantity: totalUnits,
        unitPrice: verifiedOrderItems[0]?.unitPrice || 0,
        subtotalAmount: calculatedSubtotal,
        shippingAmount: calculatedShipping,
        totalAmount: calculatedTotal,
        customerName: resolvedName,
        customerPhone: resolvedPhone,
        customerEmail: resolvedEmail,
        shippingAddress,
        landmark: customer.landmark?.trim() || '',
        city,
        state,
        pincode,
        country,
        deliveryNotes: customer.deliveryNotes?.trim() || customer.message?.trim() || '',
        additionalCustomerDetails: Object.keys(additionalCustomerDetails).length > 0 ? additionalCustomerDetails : undefined,
        paymentGateway: 'instamojo',
        paymentStatus: 'pending',
        status: 'pending_payment',
        customerEmailSent: false,
        adminEmailSent: false,
      },
    })

    // Also record submission into Payload CMS form-submissions
    try {
      let formId = body.formId
      if (!formId) {
        const formDoc = await payload.find({
          collection: 'forms',
          where: { title: { equals: 'Store Checkout Form' } },
          limit: 1,
        })
        if (formDoc.docs.length > 0) formId = formDoc.docs[0].id
      }

      if (formId) {
        const submissionData = [
          ...Object.entries(customer).map(([field, value]) => ({
            field,
            value: typeof value === 'object' ? JSON.stringify(value) : String(value ?? ''),
          })),
          { field: 'orderNumber', value: orderNumber },
          ...(calculatedShipping > 0
            ? [
                { field: 'subtotalAmount', value: String(calculatedSubtotal) },
                { field: 'shippingAmount', value: String(calculatedShipping) },
              ]
            : []),
          { field: 'totalAmount', value: String(calculatedTotal) },
        ]

        await payload.create({
          collection: 'form-submissions' as any,
          data: {
            form: formId,
            submissionData,
          },
        })
      }
    } catch (subErr) {
      console.warn('[Checkout API] Could not record form-submission:', subErr)
    }

    // 2. Build Callback & Webhook URLs
    const isBuyNow = Boolean(body.isBuyNow || body.buyNow)
    const serverUrl = process.env.NEXT_PUBLIC_SERVER_URL || 'http://localhost:3000'
    const redirectUrl = `${serverUrl}/store/order/callback?orderNumber=${encodeURIComponent(orderNumber)}${isBuyNow ? '&buyNow=1' : ''}`

    // Webhook URL: Instamojo rejects 'localhost' and '127.0.0.1' domains.
    // Set INSTAMOJO_WEBHOOK_URL in .env (e.g. https://xxx.ngrok-free.app/api/store/instamojo-webhook) for local webhook testing.
    // If on localhost without an ngrok tunnel, omit webhookUrl so payment request creation succeeds.
    const customWebhook = process.env.INSTAMOJO_WEBHOOK_URL
    const defaultWebhook = `${serverUrl}/api/store/instamojo-webhook`
    const targetWebhook = customWebhook || defaultWebhook
    const isLocalhostWebhook = targetWebhook.includes('localhost') || targetWebhook.includes('127.0.0.1')
    const webhookUrl = isLocalhostWebhook ? undefined : targetWebhook

    // 3. Request Payment Link from Instamojo
    const paymentResult = await createInstamojoPaymentRequest({
      amount: calculatedTotal,
      purpose: `Order ${orderNumber}`,
      buyerName: resolvedName.slice(0, 100),
      email: resolvedEmail,
      phone: resolvedPhone.replace(/[^0-9]/g, '').slice(-10),
      redirectUrl,
      webhookUrl,
    })

    if (!paymentResult.success) {
      // Update order to record gateway failure
      await payload.update({
        collection: 'orders' as any,
        id: newOrder.id,
        data: {
          status: 'cancelled',
          paymentStatus: 'failed',
        },
      })

      return NextResponse.json(
        {
          success: false,
          message: paymentResult.error || 'Failed to initiate Instamojo payment session.',
        },
        { status: 502 }
      )
    }

    // 4. Update order with payment request reference
    await payload.update({
      collection: 'orders' as any,
      id: newOrder.id,
      data: {
        paymentRequestId: paymentResult.paymentRequestId,
        paymentUrl: paymentResult.longurl,
      },
    })

    return NextResponse.json({
      success: true,
      orderNumber,
      paymentUrl: paymentResult.longurl,
      isMock: paymentResult.isMock,
    })
  } catch (error: any) {
    console.error('Error creating store checkout order:', error)
    return NextResponse.json(
      { success: false, message: error.message || 'An unexpected error occurred during checkout.' },
      { status: 500 }
    )
  }
}
