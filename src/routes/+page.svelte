<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "$lib/components/ui/select";
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Search, Music, Menu } from "lucide-svelte";;
	import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "$lib/components/ui/dropdown-menu";
	import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "$lib/components/ui/sheet";

	const {data} = $props();
	let { musicians, locations } = data;

	let searchQuery = $state("");
	let selectedGenre = $state({value: "", label: "All Genres"});
	let selectedInstrument = $state({value: "", label: "All Instruments"});
	let isMobileMenuOpen = $state(false);

	if (!musicians) musicians = [];

	let filteredMusicians = $derived(musicians.filter((musician) => musician.name.toLowerCase().includes(searchQuery.toLowerCase()) && (selectedGenre.value === "" || musician.music_styles.includes(selectedGenre.value)) && (selectedInstrument.value === "" || musician.instruments.includes(selectedInstrument.value))));

	function toggleMobileMenu() {
		isMobileMenuOpen = !isMobileMenuOpen;
	}
</script>


<div class="flex flex-col mb-8">
	<h2 class="text-3xl font-bold mb-4">Find Your Perfect JaMate</h2>
	<div class="flex flex-col space-y-2 w-full">
		<div class="relative w-full">
			<Search class="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
			<Input type="text" placeholder="Search musicians..." class="pl-10" bind:value={searchQuery} />
		</div>
		<Select bind:selected={selectedGenre}>
			<SelectTrigger class="w-full">
				<SelectValue placeholder="Select genre" />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="">All Genres</SelectItem>
				<SelectItem value="rock">Rock</SelectItem>
				<SelectItem value="jazz">Jazz</SelectItem>
				<SelectItem value="pop">Pop</SelectItem>
			</SelectContent>
		</Select>
		<Select bind:selected={selectedInstrument}>
			<SelectTrigger class="w-full">
				<SelectValue placeholder="Select instrument" />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value="">All instruments</SelectItem>
				<SelectItem value="piano">Piano</SelectItem>
				<SelectItem value="guitar">Guitar</SelectItem>
				<SelectItem value="bass">Bass</SelectItem>
			</SelectContent>
		</Select>
	</div>
</div>

<div class="grid grid-cols-1 gap-6">
	{#each filteredMusicians as musician}
		<Card>
			<CardHeader>
				<div class="flex items-center space-x-4">
					<Avatar>
						<AvatarImage src={musician.avatar} alt={musician.name} />
						<AvatarFallback>{musician.name[0]}</AvatarFallback>
					</Avatar>
					<div>
						<CardTitle><a href="/profile/{musician.id}">{musician.name}</a></CardTitle>
						<CardDescription>
							<span class="font-bold capitalize">{musician.instruments.join(", ")}</span>
							<br>{#if locations && locations.find(l => l.user_id == musician.user_id)}<span>{Math.round(locations.find(l => l.user_id == musician.user_id)!.distance_km)} km</span>{/if}
						</CardDescription>
					</div>
				</div>
			</CardHeader>
			<CardContent>
				<div class="flex flex-row justify-between items-center">
					<div class="flex items-center space-x-1">
						{#each musician.music_styles as genre}
							<Badge class="bg-indigo-500 hover:bg-teal-500 capitalize">{genre}</Badge>
						{/each}
					</div>
					<!-- <span class="text-yellow-400 font-semibold">★ {musician.rating}</span> -->
				</div>
			</CardContent>
			<CardFooter>
				<Button class="w-full bg-gradient-to-r from-indigo-500 to-teal-500 hover:bg-gradient-to-l" href="/chat/{musician.id}">Connect</Button>
			</CardFooter>
		</Card>
	{/each}
</div>