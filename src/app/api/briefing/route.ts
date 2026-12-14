import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI, Type } from '@google/genai';
import { recall } from '@/lib/memory';
import type { BriefingRequest, StructuredBriefing } from '@/types/shift';

export const runtime = 'nodejs';

const briefingSchema = {
  type: Type.OBJECT,
  properties: {
    nextPriorityTask: {
      type: Type.STRING,
      description: 'The single highest-priority next action for the incoming shift.',
    },
    deadEndsToAvoid: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'List of known blockers, failed approaches, or dead ends to avoid repeating.',
    },
    verifiedDecisions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: 'List of verified architectural or team decisions already agreed upon.',
    },
  },
  required: ['nextPriorityTask', 'deadEndsToAvoid', 'verifiedDecisions'],
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<BriefingRequest>;
    const projectId = body.projectId?.trim();
    const role = body.role?.trim();
    const currentTaskCue = body.currentTaskCue?.trim();
    const geniffyEnabled = Boolean(body.geniffyEnabled);

    if (!projectId || !role || !currentTaskCue) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, role, and currentTaskCue are required.' },
        { status: 400 }
      );
    }

    const rawMemoryUsed = geniffyEnabled
      ? await recall(projectId, currentTaskCue)
      : 'Geniffy Memory is OFF. No prior team memory was recalled.';

    const fallback: StructuredBriefing = {
      nextPriorityTask: currentTaskCue,
      deadEndsToAvoid: [],
      verifiedDecisions: [],
      rawMemoryUsed,
      geniffyActive: geniffyEnabled,
    };

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your_gemini_api_key_here') {
      return NextResponse.json(fallback);
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = geniffyEnabled
      ? `You are a shift handover coordinator for "${role}" working on project "${projectId}".
Incoming task cue: "${currentTaskCue}"

Strictly enforce the following recalled <memory> context. Surface every dead end in deadEndsToAvoid and every verified decision in verifiedDecisions:
<memory>
${rawMemoryUsed}
</memory>`
      : `You are a shift handover coordinator for "${role}" working on project "${projectId}".
Incoming task cue: "${currentTaskCue}"

Geniffy Memory is OFF. Ignore any prior team history and provide a standard baseline action plan with empty deadEndsToAvoid and verifiedDecisions.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: briefingSchema,
        },
      });

      const text = response.text;
      if (!text) {
        return NextResponse.json(fallback);
      }

      const parsed = JSON.parse(text) as Partial<StructuredBriefing>;
      return NextResponse.json({
        nextPriorityTask: parsed.nextPriorityTask || currentTaskCue,
        deadEndsToAvoid: Array.isArray(parsed.deadEndsToAvoid) ? parsed.deadEndsToAvoid : [],
        verifiedDecisions: Array.isArray(parsed.verifiedDecisions) ? parsed.verifiedDecisions : [],
        rawMemoryUsed,
        geniffyActive: geniffyEnabled,
      } satisfies StructuredBriefing);
    } catch (aiErr) {
      console.error('Gemini briefing generation error:', aiErr);
      return NextResponse.json(fallback);
    }
  } catch (err) {
    console.error('POST /api/briefing error:', err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : 'Failed to generate briefing.' },
      { status: 500 }
    );
  }
}
