import { NextResponse } from 'next/server';
import { processVoiceCallTranscript } from '@/lib/twilio';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const callId = body.CallSid || `call_${Date.now()}`;
    const transcript = body.SpeechResult || 'Customer requested quote for 5 Tons Coal Carbon ETP.';

    const summary = await processVoiceCallTranscript(callId, transcript);

    return NextResponse.json({
      success: true,
      processed: true,
      summary
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
