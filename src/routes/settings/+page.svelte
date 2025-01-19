<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import { Textarea } from "$lib/components/ui/textarea";
	import { Avatar, AvatarImage, AvatarFallback } from "$lib/components/ui/avatar";
	import { Upload } from "lucide-svelte";
  	import Card from "@/components/ui/card/card.svelte";

	const { data } = $props();
	const { profile, supabase } = data;

	let fullName: string = $state(profile?.name || "");
	let instagram: string = $state(profile?.instagram || "");
	let x: string = $state(profile?.x || "");
	let spotify: string = $state(profile?.spotify || "");
	let bio: string = $state(profile?.bio || "");
	let files = $state<FileList | null>(null);
	let fileInput: HTMLInputElement;
	let avatar = $state(profile?.avatar || "");
	let error: string = $state("");
	let success = $state("");

		// Read file
	$effect(() => {
		if (files) {
			const reader = new FileReader();
			reader.onload = () => {
				const result = reader.result as string;
				avatar = result;
			};
			reader.readAsDataURL(files[0]);
		}
	});

	const saveChanges = async () => {
		if (instagram != "" && !instagram.startsWith("@")) {
			error = "Instagram username must start with @";
			return;
		}

		if (spotify != "" && !spotify.startsWith("https://open.spotify.com/user/")) {
			error = "Spotify username must start with https://open.spotify.com/user/";
			return;
		}

		if (x != "" && !x.startsWith("@")) {
			error = "X username must start with @";
			return;
		}

		const { data, error: upsertError } = await supabase.from("profiles").update({
			name: fullName,
			instagram,
			x,
			spotify,
			bio,
			avatar,
		}).eq("id", profile!.id).select().single();

		if (upsertError) {
			error = upsertError.message;	
		} else {
			error = "";
			success = "Profile updated successfully!";
		}
	};
</script>

{#if profile}
<div class="space-y-6">
	<div>
		<h2 class="text-lg font-medium">Profile</h2>
		<p class="text-sm text-muted-foreground">This is how others will see you on the site.</p>
	</div>

	<div class="space-y-4">
		<!-- Avatar -->
		<div class="flex items-center gap-4">
			<Avatar class="w-20 h-20">
				<AvatarImage src={avatar} alt="Profile" />
				<AvatarFallback>JS</AvatarFallback>
			</Avatar>
			<Button variant="outline" onclick={() => fileInput.click()}>
				<Upload class="w-4 h-4 mr-2" />
				Change avatar
			</Button>
			<input type="file" class="hidden" bind:files={files} bind:this={fileInput} accept="image/*"/>
		</div>

		<!-- Form -->
		<div class="space-y-4">
			{#if error != ""}
				<span class="text-red-500">{error}</span>
			{/if}
			{#if success != ""}
				<span class="text-green-500">{success}</span>
			{/if}

			<div class="grid gap-2">
				<Label for="instagram">Instagram</Label>
				<Input id="instagram" bind:value={instagram} placeholder="@MySuperInstaName" />
			</div>
			<div class="grid gap-2">
				<Label for="x">X</Label>
				<Input id="x" bind:value={x} placeholder="@MySuperXName"/>
			</div>
			<div class="grid gap-2">
				<Label for="spotify">Spotify</Label>
				<Input id="spotify" bind:value={spotify} placeholder="https://open.spotify.com/user/aaaaaaaaaaaaa"/>
			</div>

			<div class="grid gap-2">
				<Label for="bio">Bio</Label>
				<Textarea id="bio" bind:value={bio} />
			</div>

			<div class="flex justify-end">
				<Button onclick={saveChanges}>Save changes</Button>
			</div>
		</div>
	</div>
</div>
{/if}