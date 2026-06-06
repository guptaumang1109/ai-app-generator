import { AppConfig } from '@/types/metadata';

/**
 * Compiles an AppConfig metadata object into a fully operational Next.js REST API Route (route.ts)
 */
export function generateApiRoute(config: AppConfig): string {
  const modelName = config.appName.replace(/\s+/g, '');
  const camelModelName = modelName.charAt(0).toLowerCase() + modelName.slice(1);

  return `import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * POST: Handles incoming form submissions and writes them directly to the database
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Dynamically write data based on your UI schema configurations
    const newRecord = await prisma.${camelModelName}.create({
      data: body
    });

    return NextResponse.json({ 
      success: true, 
      message: "${modelName} record created successfully", 
      data: newRecord 
    }, { status: 201 });

  } catch (error: any) {
    return NextResponse.json({ 
      success: false, 
      error: error.message || "Failed to process database mutation" 
    }, { status: 500 });
  }
}

/**
 * GET: Fetches history clusters and returns stored rows directly from the generated table
 */
export async function GET() {
  try {
    const records = await prisma.${camelModelName}.findMany({
      orderBy: { createdAt: 'desc' }
    });

    return NextResponse.json({ 
      success: true, 
      count: records.length,
      data: records 
    }, { status: 200 });

  } catch (error: any) {
    return NextResponse.json({ 
      success: false, 
      error: error.message || "Failed to read database records" 
    }, { status: 500 });
  }
}
`;
}