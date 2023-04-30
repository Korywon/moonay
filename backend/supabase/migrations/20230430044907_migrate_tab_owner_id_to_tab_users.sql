alter table "public"."tab_users" drop constraint "tab_users_tab_id_key";

alter table "public"."tab_users" drop constraint "tab_users_pkey";

drop index if exists "public"."tab_users_pkey";

alter table "public"."tab_users" add column "id" uuid not null default uuid_generate_v4();

CREATE UNIQUE INDEX tab_users_pkey ON public.tab_users USING btree (id);

alter table "public"."tab_users" add constraint "tab_users_pkey" PRIMARY KEY using index "tab_users_pkey";

insert into tab_users(tab_id, user_id) select id, owner_id from tabs;
