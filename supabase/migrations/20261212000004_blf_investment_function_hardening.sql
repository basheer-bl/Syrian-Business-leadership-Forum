create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;
alter function public.submit_investment_interest(uuid,text,text,text,text) set schema private;
create function public.submit_investment_interest(p_opportunity_id uuid, p_full_name text, p_email text, p_company text, p_message text)
returns uuid language sql security invoker set search_path = ''
as $$ select private.submit_investment_interest(p_opportunity_id,p_full_name,p_email,p_company,p_message) $$;
revoke all on function public.submit_investment_interest(uuid,text,text,text,text) from public, anon;
grant execute on function public.submit_investment_interest(uuid,text,text,text,text) to authenticated;
