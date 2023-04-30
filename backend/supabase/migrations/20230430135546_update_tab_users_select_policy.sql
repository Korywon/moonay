drop policy "Select for authenticated tab users" on "public"."tabs";

create policy "Select for authenticated tab users"
on "public"."tabs"
as permissive
for select
to authenticated
using (true);
