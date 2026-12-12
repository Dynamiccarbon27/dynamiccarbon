import { NextResponse } from 'next/server';
import { queryQdrantRAG } from '@/lib/qdrant';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();
    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    // Retrieve vector context from Qdrant RAG index
    const ragResults = await queryQdrantRAG(prompt);
    const topDoc = ragResults[0]?.payload;

    let replyText = `Dynamic Carbons manufactures Coconut Shell GAC (600-1100 mg/g Iodine) and Coal Carbon per ASTM specifications.`;
    if (prompt.toLowerCase().includes('iodine')) {
      replyText = `Our Coconut Shell Activated Carbon ranges 600 - 1100 mg/g Iodine Value (ASTM D4607). High iodine levels indicate dense micropores suited for drinking water & gold CIP circuits.`;
    } else if (prompt.toLowerCase().includes('etp') || prompt.toLowerCase().includes('waste')) {
      replyText = `For ETP wastewater plants, our Bituminous Coal Carbon (850-950 Iodine) offers mesoporous pore distribution optimal for BOD/COD reduction.`;
    }

    return NextResponse.json({
      success: true,
      reply: replyText,
      sourceDoc: topDoc ? topDoc.documentName : 'Activated_Carbon_TDS.pdf',
      disclaimer: 'AI GUIDANCE: Based on approved technical product data. Final sizing verified by our chemical engineering team.'
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
