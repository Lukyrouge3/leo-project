import { redirect } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ url, locals: { supabase } }) => {
	const code = url.searchParams.get('code');
	const next = url.searchParams.get('next') ?? '/';

	if (code) {
		const { data, error } = await supabase.auth.exchangeCodeForSession(code);

		if (!error && data.user) {
			// Check if a profile already exists for this user
			const { data: profile } = await supabase
				.from('profiles')
				.select()
				.eq('user_id', data.user.id)
				.single();

			// If no profile exists, this is a new Google signup — create a basic profile
			if (!profile) {
				const name =
					data.user.user_metadata?.full_name ||
					data.user.email?.split('@')[0] ||
					'User';

				await supabase.from('profiles').insert([
					{
						user_id: data.user.id,
						name,
						instruments: [],
						music_styles: [],
						level: 'early-beginner',
					},
				]);
			}

			redirect(303, next);
		}
	}

	// If something went wrong, redirect back to login
	redirect(303, '/login');
};
