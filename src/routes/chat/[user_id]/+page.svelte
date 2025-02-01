<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { ScrollArea } from "$lib/components/ui/scroll-area";
	import {
		Avatar,
		AvatarImage,
		AvatarFallback,
	} from "$lib/components/ui/avatar";
	import {
		Card,
		CardContent,
		CardHeader,
		CardTitle,
	} from "$lib/components/ui/card";
	import { Send, Music, Menu } from "lucide-svelte";
	import { Toaster, toast } from "svelte-sonner";
    import type { Tables } from "@/supabase.js";
  import { onMount } from "svelte";

	// let messages = $state([
	// 	{
	// 		id: 1,
	// 		sender: "John",
	// 		content: "Hey! Are you looking for a guitarist?",
	// 		time: "10:00 AM",
	// 		isSelf: false,
	// 	},
	// 	{
	// 		id: 2,
	// 		sender: "You",
	// 		content: "Yes, we need a lead guitarist for our band!",
	// 		time: "10:05 AM",
	// 		isSelf: true,
	// 	},
	// 	{
	// 		id: 3,
	// 		sender: "John",
	// 		content:
	// 			"Great! I have 5 years of experience. Can we set up an audition?",
	// 		time: "10:10 AM",
	// 		isSelf: false,
	// 	},
	// ]);

	const { data } = $props();
	const { supabase, initial_messages, profile, contact } = data;

	let messages: Tables<'chat_messages'>[] = $state(initial_messages || []);

	const handleNewMessages = (payload: any) => {
		console.log(payload, contact);
		const new_message = payload.new as Tables<"chat_messages">;

		// if (new_message.sender_id === contact!.id || new_message.receiver_id === contact!.id)
			messages.push(new_message);
	}
	supabase.channel('supabase_realtime').on('postgres_changes', {event: 'INSERT', schema: 'public', table: 'chat_messages'}, handleNewMessages).subscribe();

	let newMessage = $state("");

	async function sendMessage() {
		if (newMessage.trim() === "") return;

		await supabase.from("chat_messages").insert({
				sender_id: profile!.id,
				receiver_id: contact!.id,
				message: newMessage,
			});

		newMessage = "";
		toast.success("Message sent");
	}

	function handleKeyPress(event: any) {
		if (event.key === "Enter" && !event.shiftKey) {
			event.preventDefault();
			sendMessage();
		}
	}

	let scrollArea = $state<any>();

	const scrollToBottom = async (node: any) => {
    node.scroll({ top: node.scrollHeight, behavior: 'smooth' });
  }; 
</script>

<div class="flex-grow flex flex-col h-[calc(100vh-72px)]">
	<div class="-mt-10 px-2 py-2 text-center text-2xl border-b border-gray-400">{contact?.name}</div>
	<div class="flex-grow p-4 overflow-hidden flex flex-col">
		<ScrollArea class="h-3/4 pr-4" bind:this={scrollArea}>
			<div class="space-y-4">
				{#each messages as message}
					{@const sender = profile!.id === message.sender_id ? profile!.name : contact!.name}
					{@const isSelf = profile!.id === message.sender_id}
					<div class={`flex ${isSelf ? "justify-end" : "justify-start"}`}>
						<div class={`max-w-[70%] ${isSelf ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-800"} rounded-lg p-3`}>
							<p class="text-sm font-semibold mb-1">
								{sender}
							</p>
							<p>{message.message}</p>
							<p class="text-xs mt-1 opacity-70">
								{new Date(message.created_at).toLocaleString()}
							</p>
						</div>
					</div>
				{/each}
			</div>
		</ScrollArea>
		<div class="p-4 border-t mb-8">
			<form
				onsubmit={(event) => event.preventDefault()}
				class="flex space-x-2"
			>
				<Input
					type="text"
					placeholder="Type a message..."
					bind:value={newMessage}
					onkeypress={handleKeyPress}
					class="flex-grow"
				/>
				<Button
					onclick={sendMessage}
					class="bg-indigo-500 hover:bg-indigo-600"
				>
					<Send class="h-4 w-4 mr-2" />
					Send
				</Button>
			</form>
		</div>
	</div>
</div>
<Toaster />
