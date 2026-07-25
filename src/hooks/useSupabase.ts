import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';

export interface UseSupabaseOptions {
  orderBy?: string;
  ascending?: boolean;
}

export function useSupabase<T extends { id: number | string }>(
  table: string,
  options: UseSupabaseOptions = {}
) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const { orderBy = 'created_at', ascending = false } = options;

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: result, error: err } = await supabase
        .from(table)
        .select('*')
        .order(orderBy, { ascending });
      if (err) throw err;
      setData((result as T[]) || []);
    } catch (e: any) {
      setError(e.message || 'Erro ao carregar dados');
      // Fallback: keep current data if offline
    } finally {
      setLoading(false);
    }
  }, [table, orderBy, ascending]);

  useEffect(() => { fetchData(); }, [fetchData]);

  const insert = async (item: Omit<T, 'id'>) => {
    try {
      const { data: result, error: err } = await supabase
        .from(table)
        .insert(item as any)
        .select()
        .single();
      if (err) throw err;
      setData(prev => [result as T, ...prev]);
      return result as T;
    } catch (e: any) {
      setError(e.message);
      return null;
    }
  };

  const update = async (id: number | string, updates: Partial<T>) => {
    try {
      const { data: result, error: err } = await supabase
        .from(table)
        .update(updates as any)
        .eq('id', id)
        .select()
        .single();
      if (err) throw err;
      setData(prev => prev.map(item => item.id === id ? (result as T) : item));
      return result as T;
    } catch (e: any) {
      setError(e.message);
      return null;
    }
  };

  const remove = async (id: number | string) => {
    try {
      const { error: err } = await supabase
        .from(table)
        .delete()
        .eq('id', id);
      if (err) throw err;
      setData(prev => prev.filter(item => item.id !== id));
      return true;
    } catch (e: any) {
      setError(e.message);
      return false;
    }
  };

  return { data, loading, error, fetchData, insert, update, remove, setData };
}
