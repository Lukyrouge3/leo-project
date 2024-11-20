import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ parent }) => {
	const { supabase, user } = await parent();

	if (!user) {
		redirect(302, "/login");
		return;
	}
	const { data: profile, error: profileError} = await supabase.from("profiles").select("*").eq("user_id", user.id).single();

	if (profileError || !profile) {
		console.error("error", profileError);
		return;
		// redirect(302, "/error");
	}

	const { data: location, error: locationError } = await supabase.from("locations").select("*").eq("user_id", user.id).single();

	if (locationError || !location) {
		console.error("error", locationError);
		return;
		// redirect(302, "/error");
	}

	return { profile, location };
};