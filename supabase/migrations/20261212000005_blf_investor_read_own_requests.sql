drop policy submissions_admin_read on public.form_submissions;
create policy submissions_read on public.form_submissions for select to authenticated
using (user_id = (select auth.uid()) or exists(select 1 from public.admin_users where user_id=(select auth.uid())));
