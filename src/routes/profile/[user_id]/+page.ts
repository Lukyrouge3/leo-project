import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "../$types";

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase, user } = await parent();

	const { user_id } = params;
	// if (!user) {
	// 	redirect(302, "/login");
	// 	return;
	// }
	const { data: profile, error: profileError} = await supabase.from("profiles").select("*, likes!likee_id!inner(count)").eq("id", user_id).single();

	if (profileError || !profile) {
		console.error("error", profileError);
		return;
		// redirect(302, "/error");
	}

	const { data: location, error: locationError } = await supabase.from("locations").select("*").eq("user_id", profile.user_id).single();

	if (locationError || !location) {
		// console.error("error", locationError);
		// return;
		// redirect(302, "/error");
	}

	const { data: liked, error: likedError } = await supabase.from("likes").select("id").eq("liker_id", profile.id).eq("likee_id", user_id).maybeSingle();

	let my_profile;
	if (user) {
		const { data, error: my_profileError } = await supabase.from("profiles").select("id").eq("user_id", user.id).single();
		if (my_profileError) {
			console.error("error", my_profileError);
			return;
			// redirect(302, "/error");
		}

		my_profile = data;
	}

	return { profile, location, liked, my_profile };
};