import { Session } from "@supabase/supabase-js";
import { NextRouter } from "next/router";
import { Dispatch, SetStateAction, useCallback } from "react";
import { supabase } from "../utils/supabaseClient";

export default function useCheckSession (
  session: Session | null,
  setSession: Dispatch<SetStateAction<Session | null>>,
  router: NextRouter,
) {
  const checkSession = useCallback(() => {
    if (!session) router.push('/')
    supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) router.push('/')
      setSession(session)
    })
  }, [])

  return [checkSession]
}