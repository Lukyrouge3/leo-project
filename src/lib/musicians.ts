import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "./supabase";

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

export type Musician = {
	id: number;
	avatar: string;
	name: string;
	instruments: string;
	music_styles: string;
	bio: string;
	likecount: number;
	distance: number;
}

export async function queryMusicians(supabase: ReturnType<typeof createBrowserClient<Database>>, user?: { latitude: number, longitude: number }, page = 0, count = 10): Promise<Musician[] | null> {

	const { data: musicians, error } = await supabase.rpc('get_profile_with_distance', {
		lat: user?.latitude || 0,
		long: user?.longitude || 0
	}).order('distance', {ascending: true}).range(page * count, (page + 1) * count - 1);

	return musicians;
}