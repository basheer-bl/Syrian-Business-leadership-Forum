-- Notification delivery is separate from accepting submissions. The trigger
-- writes to the outbox in the same transaction as the form submission.
create table private.form_notification_outbox (
  submission_id uuid primary key references public.form_submissions(id) on delete cascade,
  state text not null default 'pending' check (state in ('pending', 'processing', 'sent')),
  attempts integer not null default 0,
  next_attempt_at timestamptz not null default now(),
  claimed_at timestamptz,
  sent_at timestamptz,
  last_error text,
  created_at timestamptz not null default now()
);

revoke all on private.form_notification_outbox from public, anon, authenticated;

create function private.queue_form_notification() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into private.form_notification_outbox(submission_id) values (new.id);
  return new;
end;
$$;
revoke all on function private.queue_form_notification() from public, anon, authenticated;

create trigger queue_form_notification after insert on public.form_submissions
for each row execute function private.queue_form_notification();

-- Only the trusted server role may claim or finish jobs; visitors cannot read
-- the queue or other people's form content through these functions.
create function public.claim_form_notifications(batch_size integer default 10)
returns setof public.form_submissions
language sql security definer set search_path = '' as $$
  with candidates as (
    select q.submission_id from private.form_notification_outbox q
    where (q.state = 'pending' and q.next_attempt_at <= now())
       or (q.state = 'processing' and q.claimed_at < now() - interval '10 minutes')
    order by q.created_at for update skip locked limit least(greatest(batch_size, 1), 25)
  ), claimed as (
    update private.form_notification_outbox q set state = 'processing', claimed_at = now(), attempts = attempts + 1
    from candidates c where q.submission_id = c.submission_id returning q.submission_id
  ) select s.* from public.form_submissions s join claimed c on c.submission_id = s.id;
$$;
revoke all on function public.claim_form_notifications(integer) from public, anon, authenticated;
grant execute on function public.claim_form_notifications(integer) to service_role;

create function public.finish_form_notification(p_id uuid, p_sent boolean, p_error text default null)
returns void language sql security definer set search_path = '' as $$
  update private.form_notification_outbox set
    state = case when p_sent then 'sent' else 'pending' end,
    sent_at = case when p_sent then now() else null end,
    next_attempt_at = case when p_sent then next_attempt_at else now() + make_interval(secs => least(3600, 30 * power(2, least(attempts, 7))::integer)) end,
    last_error = case when p_sent then null else left(coalesce(p_error, 'Delivery failed'), 300) end
  where submission_id = p_id and state = 'processing';
$$;
revoke all on function public.finish_form_notification(uuid, boolean, text) from public, anon, authenticated;
grant execute on function public.finish_form_notification(uuid, boolean, text) to service_role;
