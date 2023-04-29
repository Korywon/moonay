set check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.tab_balance(tab_id_input bigint)
 RETURNS double precision
 LANGUAGE plpgsql
AS $function$begin
  return (select sum(amount) from tab_changes where tab_id = tab_id_input);
end$function$
;
