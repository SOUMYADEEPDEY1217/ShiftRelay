import { Geniffy } from 'geniffy';

function getClient(): Geniffy | null {
  const apiKey = process.env.GENIFFY_API_KEY?.trim();
  if (!apiKey || apiKey === 'your_geniffy_api_key_here') {
    return null;
  }
  return new Geniffy();
}

export function spaceFor(projectId: string) {
  const client = getClient();
  if (!client) {
    throw new Error('GENIFFY_API_KEY is not configured');
  }
  return client.space(`team_${projectId}`);
}

export async function recall(projectId: string, cue: string): Promise<string> {
  try {
    const brief = await spaceFor(projectId).briefing({ cue });
    return brief || 'No prior shift handovers, dead ends, or architectural decisions logged yet.';
  } catch (err) {
    console.error('Geniffy recall error:', err);
    return 'Memory unavailable; starting shift with blank project context.';
  }
}

export async function remember(projectId: string, handoverNote: string): Promise<void> {
  try {
    await spaceFor(projectId).memories.add({
      messages: [{ role: 'user', content: handoverNote }],
    });
  } catch (err) {
    console.error('Geniffy remember error:', err);
  }
}

export async function forget(projectId: string): Promise<void> {
  try {
    const client = getClient();
    if (!client) return;
    await client.forgetSpace(`team_${projectId}`);
  } catch (err) {
    console.error('Geniffy forget error:', err);
  }
}

export async function getRawContext(projectId: string): Promise<string> {
  try {
    const space = spaceFor(projectId) as unknown as {
      context: (query?: string) => Promise<unknown>;
    };
    const ctx = await space.context(
      'Summarize all shared team decisions, dead ends, and current project status.'
    );
    return typeof ctx === 'string' ? ctx : JSON.stringify(ctx, null, 2);
  } catch (err) {
    console.error('Geniffy context error:', err);
    return 'No shared context found.';
  }
}

export async function correctMemory(projectId: string, correction: string): Promise<void> {
  try {
    const space = spaceFor(projectId) as unknown as {
      memories: { correct: (idOrPayload: unknown, payload?: unknown) => Promise<unknown> };
    };
    await space.memories.correct({ correction }, undefined);
  } catch (err) {
    console.error('Geniffy correct error:', err);
  }
}
