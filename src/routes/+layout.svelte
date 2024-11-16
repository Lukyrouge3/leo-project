<script lang="ts">
import "../app.css";
import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "$lib/components/ui/select";
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import { Search, Music, Menu } from "lucide-svelte";;
	import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "$lib/components/ui/dropdown-menu";
	import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "$lib/components/ui/sheet";
	import type { PageData } from './$types';

	export let data: PageData;
</script>

<div class="container mx-auto px-4 max-w-md">
	<header class="py-4 flex justify-between items-center">
		<div class="flex items-center space-x-2">
			<Music size={24} />
			<a class="text-2xl font-bold" href="/">BandMate</a>
		</div>
		<nav class="hidden md:flex space-x-4">
			<a href="/" class="text-gray-600 hover:text-gray-900">Home</a>
			<!-- <a href="/explore" class="text-gray-600 hover:text-gray-900">Explore</a> -->
			<a href="/about" class="text-gray-600 hover:text-gray-900">About</a>
			{#if !data.user}
				<a href="/login" class="text-gray-600 hover:text-gray-900">Login</a>
				<a href="/register" class="text-gray-600 hover:text-gray-900">Register</a>
			{/if}
		</nav>
		<div class="flex items-center space-x-2">
			{#if data.user}
				<DropdownMenu>
					<DropdownMenuTrigger>
						<Avatar>
							<AvatarImage src="/images/user.png" alt="User" />
							<AvatarFallback>U</AvatarFallback>
						</Avatar>
					</DropdownMenuTrigger>
					<DropdownMenuContent>
						<DropdownMenuItem href="/profile">Profile</DropdownMenuItem>
						<DropdownMenuItem>Settings</DropdownMenuItem>
						<DropdownMenuItem href="/logout">Logout</DropdownMenuItem>
					</DropdownMenuContent>
				</DropdownMenu>
			{/if}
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
						<!-- <a href="/explore" class="text-gray-600 hover:text-gray-900">Explore</a> -->
						<a href="/about" class="text-gray-600 hover:text-gray-900">About</a>
						{#if !data.user}
							<a href="/login" class="text-gray-600 hover:text-gray-900">Login</a>
							<a href="/register" class="text-gray-600 hover:text-gray-900">Register</a>
						{/if}
					</nav>
				</SheetContent>
			</Sheet>
		</div>
	</header>

	<main class="py-8">
		<slot></slot>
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