-- Create a table for public profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  email text unique not null,
  name text,
  role text default 'client' check (role in ('client', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.profiles enable row level security;

-- Policies for profiles
create policy "Public profiles are viewable by everyone." on public.profiles
  for select using (true);

create policy "Users can insert their own profile." on public.profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on public.profiles
  for update using (auth.uid() = id);

-- Trigger to create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, name, role)
  values (new.id, new.email, new.raw_user_meta_data->>'name', coalesce(new.raw_user_meta_data->>'role', 'client'));
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Hairstyles Table
create table public.hairstyles (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price decimal(10,2) not null,
  duration_minutes integer not null,
  deposit_required decimal(10,2) default 30.00,
  hair_included boolean default true,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.hairstyles enable row level security;

create policy "Hairstyles are viewable by everyone." on public.hairstyles
  for select using (true);

create policy "Admins can insert hairstyles." on public.hairstyles
  for insert with check (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

create policy "Admins can update hairstyles." on public.hairstyles
  for update using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

create policy "Admins can delete hairstyles." on public.hairstyles
  for delete using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Appointments Table
create table public.appointments (
  id uuid default gen_random_uuid() primary key,
  client_id uuid references public.profiles(id) not null,
  hairstyle_id uuid references public.hairstyles(id) not null,
  calendly_event_id text,
  appointment_date date not null,
  appointment_time time not null,
  deposit_paid boolean default false,
  status text default 'pending' check (status in ('pending', 'confirmed', 'cancelled', 'completed')),
  hair_length text,
  allergies text,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.appointments enable row level security;

create policy "Users can view own appointments." on public.appointments
  for select using (auth.uid() = client_id);

create policy "Admins can view all appointments." on public.appointments
  for select using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

create policy "Users can insert own appointments." on public.appointments
  for insert with check (auth.uid() = client_id);

create policy "Admins can update appointments." on public.appointments
  for update using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Gallery Table
create table public.gallery (
  id uuid default gen_random_uuid() primary key,
  image_url text not null,
  hairstyle_id uuid references public.hairstyles(id),
  uploaded_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.gallery enable row level security;

create policy "Gallery is viewable by everyone." on public.gallery
  for select using (true);

create policy "Admins can manage gallery." on public.gallery
  for all using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Reviews Table
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  client_name text not null,
  rating integer check (rating >= 1 and rating <= 5),
  comment text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.reviews enable row level security;

create policy "Reviews are viewable by everyone." on public.reviews
  for select using (true);

create policy "Admins can manage reviews." on public.reviews
  for all using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Settings Table
create table public.settings (
  id uuid default gen_random_uuid() primary key,
  payment_option text default 'stripe' check (payment_option in ('stripe', 'paypal', 'square', 'manual')),
  phone_number text,
  whatsapp_link text,
  instagram_link text,
  business_address text,
  calendly_link text,
  sms_enabled boolean default false,
  email_enabled boolean default true,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.settings enable row level security;

create policy "Settings are viewable by everyone." on public.settings
  for select using (true);

create policy "Admins can update settings." on public.settings
  for update using (exists (select 1 from public.profiles where id = auth.uid() and role = 'admin'));

-- Storage Buckets (Optional, need to be created in Supabase UI but we can add policies)
-- bucket: 'hairstyle-images'
-- bucket: 'gallery-images'
