import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { prompt } = await request.json();

    return NextResponse.json({
      success: true,
      campaign: {
        title: `Industrial Campaign: ${prompt || 'Activated Carbon'}`,
        linkedInPost: `🌊 High-purity water filtration starts with activated carbon engineered for high microporosity. At Dynamic Carbons, our Coconut Shell GAC achieves 1000+ Iodine mg/g with >98% hardness. #ActivatedCarbon #WaterTreatment`,
        coldEmail: `Subject: High-Activity Coconut Activated Carbon (1000+ Iodine) Direct Factory Supply\n\nDear Chemical Procurement Team,\n\nDynamic Carbons manufactures ASTM-tested Coconut Shell GAC for industrial water filtration. Reply to request TDS or sample bags.`,
        googleAdCopy: {
          headline1: 'Coconut Shell Carbon | 1000+ Iodine',
          headline2: 'Direct B2B Factory Supply',
          description: 'ASTM Tested Activated Carbon & Filter Media. Request Bulk Quotation & TDS.'
        },
        status: 'DRAFT'
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
