// import { redirect } from "@sveltejs/kit";
// import type { PageLoad } from "../$types";

// export const load: PageLoad = async ({ parent, params }) => {
//   const { supabase } = await parent();

// 	for(let i = 0; i < 50; i++) {
// 		const {data} = await supabase.auth.signUp({
// 			email: `${i}@${i}.com`,
// 			password: '1234abcd'
// 		});

// 		const {data: profileData, error: profileError} = await supabase.from('profiles').insert([
// 			{ user_id: data.user!.id, name: `Bot °${i}`, music_styles: ["No"], instruments: ["Tjrs pas"], level: "Bot" }
// 		]).select().single();

// 		await supabase.auth.signOut();
// 	}
// };
