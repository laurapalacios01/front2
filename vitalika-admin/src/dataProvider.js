import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.REACT_APP_SUPABASE_URL,
  process.env.REACT_APP_SUPABASE_ANON_KEY
);

export const supabaseDataProvider = {
  getList: async (resource, params) => {
    const { data, error, count } = await supabase
      .from(resource)
      .select('*', { count: 'exact' })
      .range(
        params.pagination.page * params.pagination.perPage,
        (params.pagination.page + 1) * params.pagination.perPage - 1
      );

    if (error) throw error;

    return {
      data,
      total: count || 0,
    };
  },

  getOne: async (resource, params) => {
    const { data, error } = await supabase
      .from(resource)
      .select('*')
      .eq('id', params.id)
      .single();

    if (error) throw error;

    return {
      data,
    };
  },

  create: async (resource, params) => {
    const { data, error } = await supabase
      .from(resource)
      .insert(params.data)
      .select()
      .single();

    if (error) throw error;

    return {
      data,
    };
  },

  update: async (resource, params) => {
    const { data, error } = await supabase
      .from(resource)
      .update(params.data)
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;

    return {
      data,
    };
  },

  delete: async (resource, params) => {
    const { data, error } = await supabase
      .from(resource)
      .delete()
      .eq('id', params.id)
      .select()
      .single();

    if (error) throw error;

    return {
      data,
    };
  },

  deleteMany: async (resource, params) => {
    const { data, error } = await supabase
      .from(resource)
      .delete()
      .in('id', params.ids)
      .select();

    if (error) throw error;

    return {
      data: params.ids,
    };
  },
};