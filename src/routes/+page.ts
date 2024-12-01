import type { PageLoad } from "./$types";

/**
 * Calculate the great-circle distance between two points on Earth using the Haversine formula
 * 
 * @param lat1 Latitude of the first point in decimal degrees
 * @param lon1 Longitude of the first point in decimal degrees
 * @param lat2 Latitude of the second point in decimal degrees
 * @param lon2 Longitude of the second point in decimal degrees
 * @param radius Optional radius of the Earth (default is in kilometers)
 * @returns Distance between the two points in the same unit as the radius
 */
function haversineDistance(
	lat1: number, 
	lon1: number, 
	lat2: number, 
	lon2: number, 
	radius: number = 6371 // Earth's radius in kilometers
  ): number {
	// Convert latitude and longitude to radians
	const toRadians = (degrees: number): number => degrees * (Math.PI / 180);
	
	const dLat = toRadians(lat2 - lat1);
	const dLon = toRadians(lon2 - lon1);
	
	const a = 
	  Math.sin(dLat / 2) * Math.sin(dLat / 2) +
	  Math.cos(toRadians(lat1)) * Math.cos(toRadians(lat2)) * 
	  Math.sin(dLon / 2) * Math.sin(dLon / 2);
	
	const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
	
	return radius * c;
  }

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
		for (const location of userLocations) {
			// Compute the distance from lat long to the user's location in km
			location.distance_km = haversineDistance(profile.latitude, profile.longitude, location.latitude, location.longitude);
		}
		locations = userLocations;
	}

	return { musicians: data, locations };
};