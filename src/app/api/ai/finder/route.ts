import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { application, requirement, quantity, location } = await request.json();

    return NextResponse.json({
      success: true,
      recommendation: {
        productName: 'Coconut Shell Activated Carbon (GAC 1000+ Iodine)',
        form: 'Granular (GAC)',
        meshSize: '8x30 / 12x40 Mesh',
        iodineNumber: '1000 - 1100 mg/g',
        hardness: '> 98%',
        packaging: '25 Kg Bags / 500 Kg Jumbo',
        description: `Calculated recommendation for ${application || 'Water Treatment'} targeting ${requirement || 'Chlorine & Organic'} removal.`,
        tdsLink: '/assets/card-granular.png'
      }
    });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
