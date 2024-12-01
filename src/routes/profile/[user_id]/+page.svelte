<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import {
		Avatar,
		AvatarImage,
		AvatarFallback,
	} from "$lib/components/ui/avatar";
	import { Badge } from "$lib/components/ui/badge";
	import {
		Card,
		CardHeader,
		CardTitle,
		CardDescription,
		CardContent,
	} from "$lib/components/ui/card";
	import { Separator } from "$lib/components/ui/separator";
	import {
		Tabs,
		TabsList,
		TabsTrigger,
		TabsContent,
	} from "$lib/components/ui/tabs";
	import {
		Music,
		Heart,
		MessageCircle,
		Users,
		Instagram,
		Twitter,
		Facebook,
	} from "lucide-svelte";

	const { data } = $props();
	const { profile, location, supabase, liked, my_profile } = data;

	let isFollowing = $state(false);
	let hasLiked = $state(liked != null);
	let likes = $state(profile?.likes[0].count || 0);

	const like = async () => {
		if (hasLiked) {
			await supabase.from("likes").delete().eq("likee_id", profile!.id).eq("liker_id", my_profile!.id);
			likes--;
		} else {
			await supabase.from("likes").insert({ likee_id: profile!.id, liker_id: my_profile!.id });
			likes++;
		}

		hasLiked = !hasLiked;
	};

</script>

{#if profile}
	<div class="container mx-auto p-4 max-w-md">
		<Card class="mb-4">
			<CardHeader class="relative pb-0">
				<div class="flex justify-center mb-4">
					<Avatar class="w-24 h-24">
						<AvatarImage
							src={profile.avatar}
							alt={profile.name}
						/>
						<AvatarFallback>
							{profile.name
								.split(" ")
								.map((n) => n[0])
								.join("")}
						</AvatarFallback>
					</Avatar>
				</div>
				<div class="text-center">
					<CardTitle>{profile.name}</CardTitle>
					<CardDescription
						>{#if location}{location.city}, {location.country}{/if}</CardDescription
					>
					<div class="flex justify-center space-x-1 mt-2">
						{#each profile.instruments as instrument}
						<Badge variant="secondary" class="capitalize bg-indigo-500 text-white">{instrument}</Badge>
						{/each}
					</div>
					<div class="flex justify-center space-x-1 mt-2">
						{#each profile.music_styles as genre}
						<Badge variant="secondary" class="capitalize">{genre}</Badge>
						{/each}
					</div>
				</div>
			</CardHeader>
			<CardContent>
				<p class="text-sm text-muted-foreground mb-4 text-center">
					{profile.bio}
				</p>
				<div class="flex justify-center space-x-4 mb-4">
					<!-- <div class="text-center">
					<p class="font-semibold">{profile.followers}</p>
					<p class="text-xs text-muted-foreground">Connection</p>
				</div> -->
					<div class="text-center">
						<p class="font-semibold">{likes}</p>
						<p class="text-xs text-muted-foreground">Likes</p>
					</div>
				</div>
				<div class="flex justify-center space-x-2">
					<Button variant="outline" size="icon" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ">
						<Instagram class="h-4 w-4" />
					</Button>
					<Button variant="outline" size="icon">
						<Twitter class="h-4 w-4" />
					</Button>
					<Button variant="outline" size="icon">
						<Facebook class="h-4 w-4" />
					</Button>
				</div>
			</CardContent>
		</Card>

		<div class="flex justify-center space-x-2 mb-4">
			<Button
				variant="default"
				class="w-full bg-gradient-to-r from-indigo-500 to-teal-500 hover:bg-gradient-to-l"
				href="/chat/{profile.id}">
				Connect
			</Button>
			<Button variant={"outline"} size="icon" onclick={like}>
				<Heart class="h-4 w-4 {hasLiked ? "text-red-500 fill-red-500": ""}" />
			</Button>
		</div>
	</div>
{/if}
