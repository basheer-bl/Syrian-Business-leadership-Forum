create function private.submit_public_form(p_kind text,p_name text,p_email text,p_company text,p_location text,p_subject text,p_message text,p_details jsonb,p_opportunity_id uuid,p_event_id uuid)
returns uuid language plpgsql security definer set search_path='' as $$
declare result_id uuid; actor uuid:=auth.uid();
begin
 if p_kind not in ('contact','membership','volunteer','event_registration','investment') then raise exception 'Invalid request type' using errcode='22023'; end if;
 if char_length(trim(coalesce(p_name,''))) not between 2 and 120 or char_length(trim(coalesce(p_email,''))) not between 3 and 254 or trim(p_email) !~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' or char_length(coalesce(p_company,''))>160 or char_length(coalesce(p_location,''))>160 or char_length(coalesce(p_subject,''))>200 or char_length(coalesce(p_message,''))>5000 or jsonb_typeof(coalesce(p_details,'{}'::jsonb))<>'object' or octet_length(coalesce(p_details,'{}'::jsonb)::text)>8192 then raise exception 'Invalid submission' using errcode='22023'; end if;
 if p_kind='event_registration' and not exists(select 1 from public.events where id=p_event_id and status='published') then raise exception 'Event unavailable' using errcode='22023'; end if;
 if p_kind='investment' and not exists(select 1 from public.opportunities where id=p_opportunity_id and status='published' and availability='open') then raise exception 'Opportunity unavailable' using errcode='22023'; end if;
 perform pg_catalog.pg_advisory_xact_lock(47309814);
 if (select count(*) from public.form_submissions where created_at>now()-interval '10 minutes')>=300 or (select count(*) from public.form_submissions where lower(email)=lower(trim(p_email)) and created_at>now()-interval '1 hour')>=6 then raise exception 'Submission limit reached' using errcode='P0001'; end if;
 insert into public.form_submissions(kind,user_id,opportunity_id,event_id,full_name,email,company,location,subject,message,details)
 values(p_kind,actor,case when p_kind='investment' then p_opportunity_id else null end,case when p_kind='event_registration' then p_event_id else null end,trim(p_name),trim(p_email),trim(coalesce(p_company,'')),trim(coalesce(p_location,'')),trim(coalesce(p_subject,'')),trim(coalesce(p_message,'')),coalesce(p_details,'{}'::jsonb)) returning id into result_id;
 return result_id;
end $$;
revoke all on function private.submit_public_form(text,text,text,text,text,text,text,jsonb,uuid,uuid) from public;
grant usage on schema private to anon, authenticated;
grant execute on function private.submit_public_form(text,text,text,text,text,text,text,jsonb,uuid,uuid) to anon, authenticated;
create function public.submit_public_form(p_kind text,p_name text,p_email text,p_company text default '',p_location text default '',p_subject text default '',p_message text default '',p_details jsonb default '{}'::jsonb,p_opportunity_id uuid default null,p_event_id uuid default null)
returns uuid language sql security invoker set search_path='' as $$
 select private.submit_public_form(p_kind,p_name,p_email,p_company,p_location,p_subject,p_message,p_details,p_opportunity_id,p_event_id);
$$;
revoke all on function public.submit_public_form(text,text,text,text,text,text,text,jsonb,uuid,uuid) from public;
grant execute on function public.submit_public_form(text,text,text,text,text,text,text,jsonb,uuid,uuid) to anon, authenticated;
