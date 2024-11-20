import { redirect } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ parent, params }) => {
	const { supabase, user } = await parent();
	const { user_id: contact_id } = params;

	if (!user) {
		redirect(302, "/login");
		return;
	}
	const { data: profile, error: profileError} = await supabase.from("profiles").select("*").eq("user_id", user.id).single();

	if (profileError || !profile) {
		console.log("error", profileError);
		return;
		// redirect(302, "/error");
	}

	const { data: contact, error: contactError } = await supabase.from("profiles").select("*").eq("id", contact_id).single();

	if (contactError || !contact) {
		console.log("error", contactError);
		return;
		// redirect(302, "/error");
	}

	const { data: messages, error: messagesError } = await supabase.from("chat_messages").select("*").or(`and(sender_id.eq.${profile.id},receiver_id.eq.${contact_id}),and(receiver_id.eq.${profile.id},sender_id.eq.${contact_id})`).order("created_at", { ascending: true }).limit(100);

	if (messagesError) {
		console.error("error", messagesError);
		return;
		// redirect(302, "/error");
	}

	return { profile, initial_messages: messages, contact };
};