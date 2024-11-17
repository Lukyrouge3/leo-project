import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ parent }) => {
	const { supabase, user } = await parent();
	
	const query = supabase.from("profiles").select("*").limit(10);
	if (user)
		query.neq("user_id", user.id);
	const { data, error } = await query;

	if (error) {
		console.error(error);
		return;
	}

	let locations;
	if (user) {
		const { data: profile, error: profileError } = await supabase.from("locations").select("*").eq("user_id", user.id).single();

		if (profileError) {
			console.error(profileError);
			return;
		}

		const { data: userLocations, error: locationError } = await supabase.rpc("get_locations_with_distance", {
			ref_lat: profile.latitude,
			ref_lon: profile.latitude,
		});
		if (locationError) {
			console.error(locationError);
			return;
		}
		locations = userLocations;
	}

	return { musicians: data, locations };
};