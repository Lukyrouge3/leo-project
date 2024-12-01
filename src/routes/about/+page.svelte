<script>
	import { Button } from "$lib/components/ui/button";
	import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "$lib/components/ui/card";
	import { Separator } from "$lib/components/ui/separator";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Music, Heart, Users, Instagram, Twitter, Facebook } from "lucide-svelte";;

	let appInfo = $state({
		name: "JaMate",
		tagline: "Music meets soul",
		description: "JaMate is a unique dating app designed exclusively for musicians and music enthusiasts. We believe that shared passion for music can be the foundation of beautiful relationships.",
		features: [
			{ icon: Music, title: "Musical Profiles", description: "Showcase your musical talents and preferences" },
			{ icon: Heart, title: "Harmony Matching", description: "Find your perfect musical counterpart" },
			{ icon: Users, title: "Jam Sessions", description: "Connect with fellow musicians for collaborations" },
		],
		teamMembers: [
			{ name: "Leo Arpin", role: "Founder & CEO", avatar: "/images/user.png" },
			{ name: "Florian Torrenté", role: "Lead Developer", avatar: "/images/user.png" },
		],
	});
</script>

<div class="container mx-auto p-4 max-w-3xl">
	<Card class="mb-8">
		<CardHeader class="text-center">
			<CardTitle class="text-3xl font-bold">{appInfo.name}</CardTitle>
			<CardDescription class="text-xl mt-2">{appInfo.tagline}</CardDescription>
		</CardHeader>
		<CardContent>
			<p class="text-center mb-6">{appInfo.description}</p>
			<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
				{#each appInfo.features as feature}
					<div class="flex flex-col items-center text-center">
						<svelte:component this={feature.icon} class="h-12 w-12 mb-2 text-primary" />
						<h3 class="font-semibold mb-1">{feature.title}</h3>
						<p class="text-sm text-muted-foreground">{feature.description}</p>
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>

	<Card class="mb-8">
		<CardHeader>
			<CardTitle class="text-2xl font-bold text-center">Our Team</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
				{#each appInfo.teamMembers as member}
					<div class="flex flex-col items-center text-center">
						<Avatar class="w-24 h-24 mb-4">
							<AvatarImage src={member.avatar} alt={member.name} />
							<AvatarFallback>
								{member.name
									.split(" ")
									.map((n) => n[0])
									.join("")}
							</AvatarFallback>
						</Avatar>
						<h3 class="font-semibold">{member.name}</h3>
						<p class="text-sm text-muted-foreground">{member.role}</p>
					</div>
				{/each}
			</div>
		</CardContent>
	</Card>

	<!-- <Card>
		<CardHeader>
			<CardTitle class="text-2xl font-bold text-center">Connect With Us</CardTitle>
		</CardHeader>
		<CardContent>
			<div class="flex justify-center space-x-4">
				<Button variant="outline" size="icon">
					<Instagram class="h-5 w-5" />
				</Button>
				<Button variant="outline" size="icon">
					<Twitter class="h-5 w-5" />
				</Button>
				<Button variant="outline" size="icon">
					<Facebook class="h-5 w-5" />
				</Button>
			</div>
			<Separator class="my-6" />
			<div class="text-center">
				<p class="text-sm text-muted-foreground mb-2">Have questions or feedback?</p>
				<Button>Contact Us</Button>
			</div>
		</CardContent>
	</Card> -->
</div>