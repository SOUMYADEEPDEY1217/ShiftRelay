import { NextRequest, NextResponse } from 'next/server';
import { remember } from '@/lib/memory';
import type { HandoverRequest } from '@/types/shift';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<HandoverRequest>;
    const projectId = body.projectId?.trim();
    const role = body.role?.trim();
    const note = body.note?.trim();

    if (!projectId || !role || !note) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, role, and note are required.' },
        { status: 400 }
      );
    }

    const formattedNote = `[${role}] ${note}`;
    await remember(projectId, formattedNote);

    return NextResponse.json({
      ok: true,
      projectId,
      role,
      savedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('POST /api/handover error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to save handover note.' },
      { status: 500 }
    );
  }
}
