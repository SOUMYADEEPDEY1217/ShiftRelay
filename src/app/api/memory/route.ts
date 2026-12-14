import { NextRequest, NextResponse } from 'next/server';
import { getRawContext, correctMemory, forget } from '@/lib/memory';

export const runtime = 'nodejs';

export async function GET(req: NextRequest) {
  try {
    const projectId = req.nextUrl.searchParams.get('projectId')?.trim();
    if (!projectId) {
      return NextResponse.json(
        { error: 'Missing required query parameter: projectId' },
        { status: 400 }
      );
    }

    const context = await getRawContext(projectId);
    return NextResponse.json({ projectId, context });
  } catch (err) {
    console.error('GET /api/memory error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to fetch memory context.' },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as { projectId?: string; correction?: string };
    const projectId = body.projectId?.trim();
    const correction = body.correction?.trim();

    if (!projectId || !correction) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId and correction are required.' },
        { status: 400 }
      );
    }

    await correctMemory(projectId, correction);
    return NextResponse.json({ ok: true, projectId });
  } catch (err) {
    console.error('PATCH /api/memory error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to correct memory.' },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const projectId = req.nextUrl.searchParams.get('projectId')?.trim();
    if (!projectId) {
      return NextResponse.json(
        { error: 'Missing required query parameter: projectId' },
        { status: 400 }
      );
    }

    await forget(projectId);
    return NextResponse.json({ ok: true, projectId });
  } catch (err) {
    console.error('DELETE /api/memory error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to reset project space.' },
      { status: 500 }
    );
  }
}
