create function public.submit_investment_interest(
  p_opportunity_id uuid, p_full_name text, p_email text, p_company text, p_message text
) returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  actor uuid := auth.uid();
  submission_id uuid;
begin
  if actor is null or coalesce((auth.jwt() ->> 'is_anonymous')::boolean, false) then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  if char_length(trim(coalesce(p_full_name,''))) not between 1 and 120
    or char_length(trim(coalesce(p_email,''))) not between 3 and 254
    or char_length(trim(coalesce(p_company,''))) > 160
    or char_length(trim(coalesce(p_message,''))) not between 1 and 5000 then
    raise exception 'Invalid submission' using errcode = '22023';
  end if;
  if not exists(select 1 from public.opportunities where id = p_opportunity_id and status = 'published' and availability = 'open') then
    raise exception 'Opportunity unavailable' using errcode = '22023';
  end if;
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(actor::text, 9811));
  if (select count(*) from public.form_submissions where user_id = actor and kind = 'investment' and created_at > now() - interval '1 hour') >= 6 then
    raise exception 'Submission limit reached' using errcode = 'P0001';
  end if;
  insert into public.form_submissions(kind, user_id, opportunity_id, full_name, email, company, message)
  values ('investment',actor,p_opportunity_id,trim(p_full_name),trim(p_email),trim(coalesce(p_company,'')),trim(p_message))
  returning id into submission_id;
  return submission_id;
end $$;
revoke all on function public.submit_investment_interest(uuid,text,text,text,text) from public, anon;
grant execute on function public.submit_investment_interest(uuid,text,text,text,text) to authenticated;
