import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase, user } = await parent();

	let location;
	if (user) {
		const { data, error } = await supabase.from('locations').select('latitude, longitude').eq('user_id', user.id).single();
		if (error) console.error(error);
		location = data;
	}

	return { location };
};