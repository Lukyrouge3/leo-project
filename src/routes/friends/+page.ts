import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "../$types";

export const ssr = false;

export const load: PageLoad = async ({ parent, params }) => {
  const { supabase, user, profile } = await parent();

  if (!user || !profile) {
    redirect(302, "/login");
  }

  const { data: friends, error } = await supabase.rpc("get_profiles_for_user", {
    profile_id: profile.id,
  });

  if (error) {
    console.error(error);
  }

  return {
    friends,
  };
};
