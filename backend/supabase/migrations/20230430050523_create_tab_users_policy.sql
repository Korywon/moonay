drop policy "Enable update for authenticated users only" on "public"."tabs";

create policy "Enable update for authenticated users only"
on "public"."tabs"
as permissive
for update
to authenticated
using ((EXISTS ( SELECT 1
   FROM tab_users
  WHERE ((tab_users.tab_id = tabs.id) AND (auth.uid() = tab_users.user_id) AND (tab_users.user_type = 'owner'::text)))))
with check ((EXISTS ( SELECT 1
   FROM tab_users
  WHERE ((tab_users.tab_id = tabs.id) AND (auth.uid() = tab_users.user_id) AND (tab_users.user_type = 'owner'::text)))));

drop policy "Select for authenticated owners and users" on "public"."tabs";

create policy "Select for authenticated tab users"
on "public"."tabs"
as permissive
for select
  to authenticated
  using ((EXISTS ( SELECT 1
     FROM tab_users
       WHERE ((tab_users.tab_id = tabs.id) AND (auth.uid() = tab_users.user_id)))));
