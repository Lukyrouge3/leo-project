<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { ScrollArea } from "$lib/components/ui/scroll-area";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Card, CardContent, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Search, Music, Menu, MessageSquare, UserPlus } from "lucide-svelte";;
	import { Toaster, toast } from "svelte-sonner";

	let friends = $state([
		{ id: 1, name: "John Doe", instrument: "Guitar", status: "Online", avatar: "/images/placeholder.png" },
		{ id: 2, name: "Jane Smith", instrument: "Drums", status: "Offline", avatar: "/images/placeholder.png" },
		{ id: 3, name: "Mike Johnson", instrument: "Bass", status: "Online", avatar: "/images/placeholder.png" },
		{ id: 4, name: "Emily Brown", instrument: "Vocals", status: "Away", avatar: "/images/placeholder.png" },
		{ id: 5, name: "Chris Lee", instrument: "Keyboard", status: "Online", avatar: "/images/placeholder.png" },
	]);

	let searchQuery = $state("");

	let filteredFriends = $derived(friends.filter((friend) => friend.name.toLowerCase().includes(searchQuery.toLowerCase()) || friend.instrument.toLowerCase().includes(searchQuery.toLowerCase())));

</script>

{#if profile}
<div class="container mx-auto px-4 max-w-md flex flex-col">
	<div class="mb-4 relative">
		<Search class="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
		<Input type="text" placeholder="Search friends..." bind:value={searchQuery} class="pl-10" />
	</div>
	<ScrollArea class="h-full pr-4">
		<div class="space-y-4">
			{#each filteredFriends as friend (friend.id)}
				<div class="flex items-center justify-between bg-gray-100 p-3 rounded-lg">
					<div class="flex items-center space-x-3">
						<Avatar>
							<AvatarImage src={friend.avatar} alt={friend.name} />
							<AvatarFallback>{friend.name[0]}</AvatarFallback>
						</Avatar>
						<div>
							<p class="font-semibold">{friend.name}</p>
							<p class="text-sm text-gray-600">{friend.instrument}</p>
						</div>
					</div>
					<div class="flex items-center space-x-2">
						<div class={`w-2 h-2 rounded-full ${friend.status === "Online" ? "bg-green-500" : friend.status === "Offline" ? "bg-gray-500" : "bg-yellow-500"}`}></div>
						<Button variant="ghost" size="icon" href="/chat/{friend.id}">
							<MessageSquare class="h-5 w-5" />
						</Button>
					</div>
				</div>
			{/each}
		</div>
	</ScrollArea>
	<div class="p-4 border-t">
		<Button href="/" class="w-full bg-indigo-500 hover:bg-indigo-600">
			<UserPlus class="h-4 w-4 mr-2" />
			Add New Friend
		</Button>
	</div>
	<Toaster />
</div>
{/if}