do $$
declare t text; visible text;
begin
 for t in select unnest(array['opportunities','programs','events','articles','board_members']) loop
  visible := case when t='board_members' then 'published' else 'status = ''published''' end;
  execute format('drop policy admin_all on public.%I', t);
  execute format('drop policy published_read on public.%I', t);
  execute format('create policy content_read on public.%I for select to anon, authenticated using (%s or exists (select 1 from public.admin_users where user_id = (select auth.uid())))',t,visible);
  execute format('create policy admin_insert on public.%I for insert to authenticated with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())))',t);
  execute format('create policy admin_update on public.%I for update to authenticated using (exists (select 1 from public.admin_users where user_id = (select auth.uid()))) with check (exists (select 1 from public.admin_users where user_id = (select auth.uid())))',t);
  execute format('create policy admin_delete on public.%I for delete to authenticated using (exists (select 1 from public.admin_users where user_id = (select auth.uid())))',t);
 end loop;
end $$;
