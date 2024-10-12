<script>
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "$lib/components/ui/select";
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Search, Music, Menu } from "lucide-svelte";;
	import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "$lib/components/ui/dropdown-menu";

	let searchQuery = $state("");
	let selectedGenre = $state("");

	const musicians = [
		{ id: 1, name: "Alex Smith", instrument: "Guitar", genre: "Rock", rating: 4.5, image: "/images/placeholder.png" },
		{ id: 2, name: "Emma Johnson", instrument: "Drums", genre: "Jazz", rating: 4.8, image: "/images/placeholder.png" },
		{ id: 3, name: "Michael Brown", instrument: "Bass", genre: "Pop", rating: 4.2, image: "/images/placeholder.png" },
	];

	let filteredMusicians = $derived(musicians.filter((musician) => musician.name.toLowerCase().includes(searchQuery.toLowerCase()) && (selectedGenre === "" || musician.genre === selectedGenre)));
</script>

<div class="container mx-auto px-4">
	<header class="py-4 flex justify-between items-center">
		<div class="flex items-center space-x-2">
			<Music size={24} />
			<h1 class="text-2xl font-bold">BandMate</h1>
		</div>
		<nav class="hidden md:flex space-x-4">
			<a href="/" class="text-gray-600 hover:text-gray-900">Home</a>
			<a href="/explore" class="text-gray-600 hover:text-gray-900">Explore</a>
			<a href="/about" class="text-gray-600 hover:text-gray-900">About</a>
		</nav>
		<div class="flex items-center space-x-2">
			<DropdownMenu>
				<DropdownMenuTrigger>
					<Avatar>
						<AvatarImage src="/images/user.png" alt="User" />
						<AvatarFallback>U</AvatarFallback>
					</Avatar>
				</DropdownMenuTrigger>
				<DropdownMenuContent>
					<DropdownMenuItem>Profile</DropdownMenuItem>
					<DropdownMenuItem>Settings</DropdownMenuItem>
					<DropdownMenuItem>Logout</DropdownMenuItem>
				</DropdownMenuContent>
			</DropdownMenu>
			<Button variant="ghost" class="md:hidden">
				<Menu size={24} />
			</Button>
		</div>
	</header>

	<main class="py-8">
		<div class="flex flex-col md:flex-row justify-between items-center mb-8">
			<h2 class="text-3xl font-bold mb-4 md:mb-0">Find Your Perfect Bandmate</h2>
			<div class="flex space-x-2 w-full md:w-auto">
				<div class="relative w-full md:w-64">
					<Search class="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
					<Input type="text" placeholder="Search musicians..." class="pl-10" bind:value={searchQuery} />
				</div>
				<Select bind:value={selectedGenre}>
					<SelectTrigger class="w-[180px]">
						<SelectValue placeholder="Select genre" />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value="">All Genres</SelectItem>
						<SelectItem value="Rock">Rock</SelectItem>
						<SelectItem value="Jazz">Jazz</SelectItem>
						<SelectItem value="Pop">Pop</SelectItem>
					</SelectContent>
				</Select>
			</div>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			{#each filteredMusicians as musician}
				<Card>
					<CardHeader>
						<div class="flex items-center space-x-4">
							<Avatar>
								<AvatarImage src={musician.image} alt={musician.name} />
								<AvatarFallback>{musician.name[0]}</AvatarFallback>
							</Avatar>
							<div>
								<CardTitle>{musician.name}</CardTitle>
								<CardDescription>{musician.instrument}</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent>
						<div class="flex justify-between items-center">
							<Badge>{musician.genre}</Badge>
							<span class="text-yellow-500">★ {musician.rating}</span>
						</div>
					</CardContent>
					<CardFooter>
						<Button class="w-full">Connect</Button>
					</CardFooter>
				</Card>
			{/each}
		</div>
	</main>

	<footer class="py-4 mt-8 border-t">
		<div class="flex justify-between items-center">
			<p class="text-sm text-gray-600">© 2023 BandMate. All rights reserved.</p>
			<div class="flex space-x-4">
				<a href="/terms" class="text-sm text-gray-600 hover:text-gray-900">Terms</a>
				<a href="/privacy" class="text-sm text-gray-600 hover:text-gray-900">Privacy</a>
				<a href="/contact" class="text-sm text-gray-600 hover:text-gray-900">Contact</a>
			</div>
		</div>
	</footer>
</div>
