import { NextResponse } from 'next/server';
import { sendWhatsAppMessage } from '@/lib/whatsapp';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token === (process.env.WHATSAPP_VERIFY_TOKEN || 'dynamic_carbons_token')) {
    return new Response(challenge, { status: 200 });
  }
  return new Response('Forbidden', { status: 403 });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    console.log('[WhatsApp Webhook Inbound Payload]:', JSON.stringify(body).slice(0, 100));

    // Simulated automated WhatsApp reply
    await sendWhatsAppMessage('+91 99724 82636', 'Thank you for contacting Dynamic Carbons. Our AI Assistant has dispatched the Activated Carbon TDS to your chat.');

    return NextResponse.json({ status: 'EVENT_RECEIVED' });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
