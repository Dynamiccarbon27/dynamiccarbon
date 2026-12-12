import { NextResponse } from 'next/server';
import { z } from 'zod';
import { enqueueTask } from '@/lib/redis';
import { sendLeadEmailNotification } from '@/lib/resend';

const leadInputSchema = z.object({
  name: z.string().min(2),
  company: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(8),
  product: z.string(),
  quantity: z.string(),
  location: z.string(),
  message: z.string().optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validated = leadInputSchema.parse(body);

    const leadId = `LEAD-${Math.floor(1000 + Math.random() * 9000)}`;

    // AI Intent Scoring calculation (0-100)
    let aiScore = 75;
    if (validated.quantity.includes('20+')) aiScore += 15;
    if (validated.company.toLowerCase().includes('pharma') || validated.company.toLowerCase().includes('ltd')) aiScore += 5;

    // Enqueue background processing job via BullMQ
    await enqueueTask({
      type: 'LEAD_SCORING',
      leadId,
      data: { ...validated, score: aiScore }
    });

    // Trigger Resend email notification
    await sendLeadEmailNotification(validated.email, validated.name, leadId);

    return NextResponse.json({
      success: true,
      leadId,
      score: aiScore,
      message: 'Requirement registered and queued for sales processing.'
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
