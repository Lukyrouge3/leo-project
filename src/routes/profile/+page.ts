import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "../$types";

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase, user } = await parent();

	if (!user) {
		redirect(302, "/login");
	}

	const { data: profile, error: profileError} = await supabase.from("profiles").select("*").eq("user_id", user.id).single();

	if (profileError || !profile) {
		redirect(302, "/error");
	}

	redirect(302, "/profile/" + profile.id);
};