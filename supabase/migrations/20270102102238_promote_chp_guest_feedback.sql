-- Promote the single feedback store without duplicating or deleting any messages.
-- The old preview endpoint addresses the previous table name only.
alter table public.chp_preview_guest_feedback rename to chp_guest_feedback;
alter table public.chp_guest_feedback rename constraint chp_preview_guest_feedback_pkey to chp_guest_feedback_pkey;
alter index public.chp_preview_feedback_recent rename to chp_guest_feedback_recent;
alter policy "No browser access to preview feedback" on public.chp_guest_feedback
  rename to "No browser access to guest feedback";
