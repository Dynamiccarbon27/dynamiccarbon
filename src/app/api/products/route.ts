import { NextResponse } from 'next/server';

const ALL_PRODUCTS = Array.from({ length: 16 }, (_, i) => ({
  id: `prod-${i + 1}`,
  name: i % 2 === 0 ? `Coconut Shell Activated Carbon Grade ${i + 1} (GAC)` : `Coal-Based Activated Carbon Grade ${i + 1} (Pellets)`,
  category: i % 3 === 0 ? 'Coconut Carbon' : i % 3 === 1 ? 'Coal Carbon' : 'Filter Media',
  form: i % 2 === 0 ? 'Granular (GAC)' : '4mm Pellets',
  meshSize: i % 2 === 0 ? '8x30 Mesh' : '12x40 Mesh',
  iodineNumber: `${700 + i * 25} mg/g`,
  hardness: '> 98%',
  bulkDensity: '0.50 g/cc',
  packaging: '25 Kg Bags / 500 Kg Jumbo',
  moq: '1 Metric Ton',
  applications: ['Water Treatment', 'ETP Plant', 'Air Purification'],
  image: '/assets/card-granular.png',
  description: 'ASTM-certified high purity activated carbon for industrial and commercial water filtration systems.'
}));

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '12', 10);
  const search = searchParams.get('search') || '';
  const category = searchParams.get('category') || '';

  let filtered = ALL_PRODUCTS;
  if (category) {
    filtered = filtered.filter(p => p.category.toLowerCase() === category.toLowerCase());
  }
  if (search) {
    filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  }

  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedItems = filtered.slice(startIndex, endIndex);

  return NextResponse.json({
    success: true,
    page,
    limit,
    totalItems: filtered.length,
    totalPages: Math.ceil(filtered.length / limit),
    data: paginatedItems
  });
}
