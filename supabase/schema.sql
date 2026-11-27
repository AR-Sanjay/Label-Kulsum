-- Run in Supabase SQL Editor.
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  company text check (company is null or char_length(company) <= 160),
  email text not null check (email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$' and char_length(email) <= 200),
  phone text not null check (phone ~ '^\+?[0-9\s-]{8,16}$'),
  enquiry_type text not null check (enquiry_type in ('Customised Outfit','Designer Collection','Embroidery Job Work','Sampling','Bulk Order','Business Collaboration','Other')),
  message text not null check (char_length(message) between 10 and 3000),
  reference_path text check (reference_path is null or char_length(reference_path) <= 200)
);
alter table public.enquiries enable row level security;
-- Visitors may only INSERT. Nobody can read via the public key; view rows in the Supabase dashboard.
create policy "public can submit enquiries" on public.enquiries for insert to anon with check (true);

-- Private bucket: 5 MB, images only.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('enquiry-references','enquiry-references',false,5242880,array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
create policy "public can upload references" on storage.objects for insert to anon with check (bucket_id = 'enquiry-references');
