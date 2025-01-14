CREATE FUNCTION public.calculate_distances(user_lat double precision, user_lng double precision) RETURNS TABLE(location_id bigint, user_id uuid, distance_meters double precision, distance_kilometers double precision, distance_miles double precision)
    LANGUAGE plpgsql
    AS $$BEGIN
    RETURN QUERY
    SELECT 
        l.id as location_id,
        l.user_id as user_id,
        6371 * acos(
            cos(radians(user_lat)) * 
            cos(radians(l.latitude)) * 
            cos(radians(l.longitude) - radians(user_lng)) + 
            sin(radians(user_lat)) * 
            sin(radians(l.latitude))
        ) as distance_km
    FROM 
        locations l
    ORDER BY 
        distance_km;
END;$$;

ALTER FUNCTION public.calculate_distances(user_lat double precision, user_lng double precision) OWNER TO supabase_admin;

GRANT ALL ON FUNCTION public.calculate_distances(user_lat double precision, user_lng double precision) TO postgres;
GRANT ALL ON FUNCTION public.calculate_distances(user_lat double precision, user_lng double precision) TO anon;
GRANT ALL ON FUNCTION public.calculate_distances(user_lat double precision, user_lng double precision) TO authenticated;
GRANT ALL ON FUNCTION public.calculate_distances(user_lat double precision, user_lng double precision) TO service_role;

CREATE FUNCTION public.get_locations_with_distance(ref_lat double precision, ref_lon double precision) RETURNS TABLE(location_id bigint, user_id uuid, latitude double precision, longitude double precision, distance_km double precision)
    LANGUAGE plpgsql
    AS $$
BEGIN
    RETURN QUERY
    SELECT 
        l.id as location_id,
        l.user_id as user_id,
        l.latitude,
        l.longitude,
        -- Haversine formula to calculate distance in kilometers
        6371 * acos(
            cos(radians(ref_lat)) * 
            cos(radians(l.latitude)) * 
            cos(radians(l.longitude) - radians(ref_lon)) + 
            sin(radians(ref_lat)) * 
            sin(radians(l.latitude))
        ) as distance_km
    FROM locations l
    ORDER BY distance_km;
END;
$$;


ALTER FUNCTION public.get_locations_with_distance(ref_lat double precision, ref_lon double precision) OWNER TO supabase_admin;

GRANT ALL ON FUNCTION public.get_locations_with_distance(ref_lat double precision, ref_lon double precision) TO postgres;
GRANT ALL ON FUNCTION public.get_locations_with_distance(ref_lat double precision, ref_lon double precision) TO anon;
GRANT ALL ON FUNCTION public.get_locations_with_distance(ref_lat double precision, ref_lon double precision) TO authenticated;
GRANT ALL ON FUNCTION public.get_locations_with_distance(ref_lat double precision, ref_lon double precision) TO service_role;