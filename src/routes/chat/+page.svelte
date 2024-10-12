<script>
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { ScrollArea } from "$lib/components/ui/scroll-area";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Send, Music, Menu } from "lucide-svelte";;
	import { Toaster, toast } from "svelte-sonner";

	let messages = $state([
		{ id: 1, sender: "John", content: "Hey! Are you looking for a guitarist?", time: "10:00 AM", isSelf: false },
		{ id: 2, sender: "You", content: "Yes, we need a lead guitarist for our band!", time: "10:05 AM", isSelf: true },
		{ id: 3, sender: "John", content: "Great! I have 5 years of experience. Can we set up an audition?", time: "10:10 AM", isSelf: false },
	]);

	let newMessage = $state("");

	function sendMessage() {
		if (newMessage.trim() === "") return;

		const newMsg = {
			id: messages.length + 1,
			sender: "You",
			content: newMessage,
			time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
			isSelf: true,
		};

		messages = [...messages, newMsg];
		newMessage = "";
		toast.success("Message sent");
	}

	function handleKeyPress(event) {
		if (event.key === "Enter" && !event.shiftKey) {
			event.preventDefault();
			sendMessage();
		}
	}
</script>

<div class="container mx-auto px-4 max-w-2xl min-h-screen flex flex-col">
	<Card class="flex-grow flex flex-col h-screen">
		<CardHeader class="flex flex-row items-center justify-between py-4 px-6 border-b">
			<div class="flex items-center space-x-4">
				<Button variant="ghost" size="icon">
					<Menu class="h-6 w-6" />
				</Button>
				<div class="flex items-center">
					<Music class="h-6 w-6 text-indigo-500 mr-2" />
					<CardTitle class="text-xl font-bold">BandMate Chat</CardTitle>
				</div>
			</div>
			<Avatar>
				<AvatarImage src="/images/user.png" alt="User" />
				<AvatarFallback>U</AvatarFallback>
			</Avatar>
		</CardHeader>
		<CardContent class="flex-grow p-4 overflow-hidden flex flex-col">
			<ScrollArea class="h-full pr-4 my-4">
				<div class="space-y-4">
					{#each messages as message (message.id)}
						<div class={`flex ${message.isSelf ? "justify-end" : "justify-start"}`}>
							<div class={`max-w-[70%] ${message.isSelf ? "bg-indigo-500 text-white" : "bg-gray-200 text-gray-800"} rounded-lg p-3`}>
								<p class="text-sm font-semibold mb-1">{message.sender}</p>
								<p>{message.content}</p>
								<p class="text-xs mt-1 opacity-70">{message.time}</p>
							</div>
						</div>
					{/each}
				</div>
			</ScrollArea>
			<div class="p-4 border-t mb-8">
				<form onsubmit={(event) => event.preventDefault()} class="flex space-x-2">
					<Input type="text" placeholder="Type a message..." bind:value={newMessage} onkeypress={handleKeyPress} class="flex-grow" />
					<Button onclick={sendMessage} class="bg-indigo-500 hover:bg-indigo-600">
						<Send class="h-4 w-4 mr-2" />
						Send
					</Button>
				</form>
			</div>
		</CardContent>
		
	</Card>
	<Toaster />
</div>
