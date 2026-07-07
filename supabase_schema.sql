-- ==========================================
-- 1. SETUP SCHEMAS, TABLES, AND CONSTRAINTS
-- ==========================================

-- Profiles Table (Linked to Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    role TEXT NOT NULL CHECK (
        role IN (
            'super_admin',
            'manager',
            'teacher',
            'caregiver',
            'helper',
            'parent'
        )
    ),
    phone TEXT,
    avatar_url TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Classrooms Table
CREATE TABLE IF NOT EXISTS public.classrooms (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    capacity INT DEFAULT 15,
    min_age INT, -- in months
    max_age INT, -- in months
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Children Table
CREATE TABLE IF NOT EXISTS public.children (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    date_of_birth DATE NOT NULL,
    classroom_id UUID REFERENCES public.classrooms(id) ON DELETE SET NULL,
    parent_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    allergies TEXT DEFAULT 'None',
    emergency_contact TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Attendance Logs Table
CREATE TABLE IF NOT EXISTS public.attendance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id UUID REFERENCES public.children(id) ON DELETE CASCADE NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Checked In', 'Checked Out')),
    logged_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Daily Activity Logs Table (Naps, Meals, Potty, Learning Activities)
CREATE TABLE IF NOT EXISTS public.daily_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id UUID REFERENCES public.children(id) ON DELETE CASCADE NOT NULL,
    activity_type TEXT NOT NULL CHECK (activity_type IN ('meal', 'nap', 'potty', 'activity', 'general')),
    title TEXT NOT NULL, -- e.g., "Lunch", "Nap time started", "Playground Activity"
    description TEXT, -- e.g., "Ate 100% of food", "Slept for 1.5 hours"
    logged_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Incidents Table
CREATE TABLE IF NOT EXISTS public.incidents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id UUID REFERENCES public.children(id) ON DELETE CASCADE NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    reported_to_parent BOOLEAN DEFAULT FALSE,
    logged_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Invoices Table (Billing)
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    child_id UUID REFERENCES public.children(id) ON DELETE CASCADE NOT NULL,
    parent_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    amount NUMERIC(10, 2) NOT NULL CHECK (amount >= 0),
    status TEXT NOT NULL CHECK (status IN ('Pending', 'Paid', 'Overdue')),
    due_date DATE NOT NULL,
    billing_period_start DATE NOT NULL,
    billing_period_end DATE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);


-- ==========================================
-- 2. AUTOMATIC USER PROFILE SYNC (TRIGGER)
-- ==========================================

-- Trigger Function to auto-populate profiles on Auth Sign Up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger
SECURITY DEFINER SET search_path = public
LANGUAGE plpgsql AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, role, phone)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', ''),
    COALESCE(new.raw_user_meta_data->>'role', 'parent'),
    new.raw_user_meta_data->>'phone'
  );
  RETURN new;
END;
$$;

-- Create Trigger on auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- ==========================================
-- 3. ENABLE ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.classrooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.children ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;


-- ==========================================
-- 4. ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- A Helper function to check if the current request user is a Manager/Admin
CREATE OR REPLACE FUNCTION public.is_staff(user_id UUID)
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = user_id AND role IN ('super_admin', 'manager', 'teacher', 'caregiver', 'helper')
  );
$$ LANGUAGE sql SECURITY DEFINER;


-- --- PROFILES POLICIES ---

-- Staff can view all profiles; Parents can view their own profile
CREATE POLICY "View Profiles Policy" ON public.profiles
  FOR SELECT TO authenticated
  USING (public.is_staff(auth.uid()) OR auth.uid() = id);

-- Users can update their own profile details (like phone or avatar)
CREATE POLICY "Update Self Profile Policy" ON public.profiles
  FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- Managers/Admins can update any profile (assign roles, disable accounts)
CREATE POLICY "Manager Manage Profiles Policy" ON public.profiles
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('super_admin', 'manager')
    )
  );


-- --- CLASSROOMS POLICIES ---

-- Authenticated users (parents/staff) can view classrooms list
CREATE POLICY "Read Classrooms Policy" ON public.classrooms
  FOR SELECT TO authenticated
  USING (true);

-- Only Managers/Admins can insert, update, or delete classrooms
CREATE POLICY "Modify Classrooms Policy" ON public.classrooms
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('super_admin', 'manager')
    )
  );


-- --- CHILDREN POLICIES ---

-- Staff can view all children; Parents can only view their own registered children
CREATE POLICY "View Children Policy" ON public.children
  FOR SELECT TO authenticated
  USING (public.is_staff(auth.uid()) OR parent_id = auth.uid());

-- Managers/Admins can register/edit children
CREATE POLICY "Manage Children Policy" ON public.children
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('super_admin', 'manager')
    )
  );


-- --- ATTENDANCE POLICIES ---

-- Staff can view all attendance; Parents can only see attendance of their own children
CREATE POLICY "View Attendance Policy" ON public.attendance
  FOR SELECT TO authenticated
  USING (
    public.is_staff(auth.uid()) OR 
    child_id IN (SELECT id FROM public.children WHERE parent_id = auth.uid())
  );

-- Teachers and caregivers can log/update attendance
CREATE POLICY "Manage Attendance Policy" ON public.attendance
  FOR ALL TO authenticated
  USING (public.is_staff(auth.uid()));


-- --- DAILY LOGS POLICIES ---

-- Staff can view all daily activity logs; Parents can view their children's logs
CREATE POLICY "View Daily Logs Policy" ON public.daily_logs
  FOR SELECT TO authenticated
  USING (
    public.is_staff(auth.uid()) OR 
    child_id IN (SELECT id FROM public.children WHERE parent_id = auth.uid())
  );

-- Teachers and Caregivers can add/update daily logs
CREATE POLICY "Manage Daily Logs Policy" ON public.daily_logs
  FOR ALL TO authenticated
  USING (public.is_staff(auth.uid()));


-- --- INCIDENTS POLICIES ---

-- Staff can view all incidents; Parents can view incidents for their children ONLY IF reported_to_parent is true
CREATE POLICY "View Incidents Policy" ON public.incidents
  FOR SELECT TO authenticated
  USING (
    public.is_staff(auth.uid()) OR 
    (child_id IN (SELECT id FROM public.children WHERE parent_id = auth.uid()) AND reported_to_parent = true)
  );

-- Teachers, Caregivers, Managers can create or manage incidents
CREATE POLICY "Manage Incidents Policy" ON public.incidents
  FOR ALL TO authenticated
  USING (public.is_staff(auth.uid()));


-- --- INVOICES (BILLING) POLICIES ---

-- Managers can view/modify all invoices; Parents can only view invoices linked to their children
CREATE POLICY "View Invoices Policy" ON public.invoices
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('super_admin', 'manager')
    ) OR 
    parent_id = auth.uid()
  );

-- Only Managers/Admins can create, edit, or delete invoices
CREATE POLICY "Manage Invoices Policy" ON public.invoices
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles 
      WHERE id = auth.uid() AND role IN ('super_admin', 'manager')
    )
  );
