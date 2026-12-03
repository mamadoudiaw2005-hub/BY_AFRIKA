import { NextResponse } from 'next/server';
import { supabase } from '../../../lib/supabase';

export const dynamic = 'force-dynamic';

/**
 * Route API légère appelée périodiquement (Vercel Cron / GitHub Actions)
 * pour maintenir une activité régulière sur Supabase et éviter la mise en pause.
 */
export async function GET() {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('id')
      .limit(1);

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message, timestamp: new Date().toISOString() },
        { status: 500 }
      );
    }

    return NextResponse.json({
      ok: true,
      active: true,
      checkedRows: Array.isArray(data) ? data.length : 0,
      timestamp: new Date().toISOString()
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err?.message || 'Unknown error', timestamp: new Date().toISOString() },
      { status: 500 }
    );
  }
}
