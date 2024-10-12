<script>
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "$lib/components/ui/select";
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Search, Music, Menu } from "lucide-svelte";;
	import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "$lib/components/ui/dropdown-menu";
	import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "$lib/components/ui/sheet";

	let searchQuery = $state("");
	let selectedGenre = $state("");
	let isMobileMenuOpen = $state(false);

	const musicians = [
		{ id: 1, name: "Alex Smith", instrument: "Guitar", genre: ["Rock", "Pop"], rating: 4.5, image: "https://placehold.co/400" },
		{ id: 2, name: "Emma Johnson", instrument: "Drums", genre: ["Jazz"], rating: 4.8, image: "https://placehold.co/400" },
		{ id: 3, name: "Michael Brown", instrument: "Bass", genre: ["Pop"], rating: 4.2, image: "https://placehold.co/400" },
	];

	let filteredMusicians = $derived(musicians.filter((musician) => musician.name.toLowerCase().includes(searchQuery.toLowerCase()) && (selectedGenre === "" || musician.genre.includes(selectedGenre))));

	function toggleMobileMenu() {
		isMobileMenuOpen = !isMobileMenuOpen;
	}
</script>

<div class="container mx-auto px-4 max-w-md">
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
			<Sheet>
				<SheetTrigger >
					<Button variant="ghost" class="md:hidden">
						<Menu size={24} />
					</Button>
				</SheetTrigger>
				<SheetContent side="right">
					<SheetHeader>
						<SheetTitle>Menu</SheetTitle>
					</SheetHeader>
					<nav class="flex flex-col space-y-4 mt-4">
						<a href="/" class="text-gray-600 hover:text-gray-900">Home</a>
						<a href="/explore" class="text-gray-600 hover:text-gray-900">Explore</a>
						<a href="/about" class="text-gray-600 hover:text-gray-900">About</a>
					</nav>
				</SheetContent>
			</Sheet>
		</div>
	</header>

	<main class="py-8">
		<div class="flex flex-col mb-8">
			<h2 class="text-3xl font-bold mb-4">Find Your Perfect Bandmate</h2>
			<div class="flex flex-col space-y-2 w-full">
				<div class="relative w-full">
					<Search class="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
					<Input type="text" placeholder="Search musicians..." class="pl-10" bind:value={searchQuery} />
				</div>
				<Select>
					<SelectTrigger class="w-full">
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

		<div class="grid grid-cols-1 gap-6">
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
								<CardDescription><span class="font-bold">{musician.instrument}</span> <br>Hello world !</CardDescription>
							</div>
						</div>
					</CardHeader>
					<CardContent>
                        <div class="flex flex-row justify-between items-center">
                            <div class="flex items-center space-x-1">
                                {#each musician.genre as genre}
							        <Badge class="bg-indigo-500 hover:bg-teal-500">{genre}</Badge>
                                {/each}
						    </div>
							<span class="text-yellow-400 font-semibold">★ {musician.rating}</span>
                        </div>
					</CardContent>
					<CardFooter>
						<Button class="w-full bg-gradient-to-r from-indigo-500 to-teal-500 hover:bg-gradient-to-l">Connect</Button>
					</CardFooter>
				</Card>
			{/each}
		</div>
	</main>

	<footer class="py-4 mt-8 border-t">
		<div class="flex flex-col md:flex-row justify-between items-center">
			<p class="text-sm text-gray-600 mb-2 md:mb-0">© 2023 BandMate. All rights reserved.</p>
			<div class="flex space-x-4">
				<a href="/terms" class="text-sm text-gray-600 hover:text-gray-900">Terms</a>
				<a href="/privacy" class="text-sm text-gray-600 hover:text-gray-900">Privacy</a>
				<a href="/contact" class="text-sm text-gray-600 hover:text-gray-900">Contact</a>
			</div>
		</div>
	</footer>
</div>