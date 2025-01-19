<script lang="ts">
	import { Button } from "$lib/components/ui/button";
	import { Input } from "$lib/components/ui/input";
	import { Label } from "$lib/components/ui/label";
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "$lib/components/ui/card";
	import { Alert, AlertDescription, AlertTitle } from "$lib/components/ui/alert";
	import { Music, CircleAlert } from "lucide-svelte";;
	import { Toaster, toast } from "svelte-sonner";
	import * as z from "zod";
	import * as Select from "$lib/components/ui/select";
    import type { Selected } from "bits-ui";
	import * as RadioGroup from "$lib/components/ui/radio-group";

	const { data } = $props();
	const { supabase } = data; 

	let name = $state("");
	let email = $state("");
	let password = $state("");
	let confirmPassword = $state("");
	let errorMessage = $state("");
	let musicStyles: Selected<string>[] = $state([]);
	let instruments: Selected<string>[] = $state([]);
	let level = $state("early-begginer");

	const registerSchema = z
		.object({
			name: z.string().min(2, "Name must be at least 2 characters long"),
			email: z.string().email("Invalid email address"),
			password: z.string().min(8, "Password must be at least 8 characters long"),
			confirmPassword: z.string(),
		})
		.refine((data) => data.password === data.confirmPassword, {
			message: "Passwords don't match",
			path: ["confirmPassword"],
		});

	const getPosition = function (options: PositionOptions) {
		return new Promise(function (resolve, reject) {
			navigator.geolocation.getCurrentPosition(resolve, reject, options);
		});
	}

	let debug = $state("");

	async function handleRegister() {
		try {
			registerSchema.parse({ name, email, password, confirmPassword, musicStyles, instruments });
			if (musicStyles.length == 0)
				throw new Error( "Please select at least one music style" );
			if (instruments.length == 0)
				throw new Error("Please select at least one instrument" );
			errorMessage = "";
			
			if (!("geolocation" in navigator)) {
				errorMessage = "Geolocation is not available";
				return;
			}

			const coords: GeolocationPosition = await getPosition({enableHighAccuracy: true}) as GeolocationPosition;


			const { data, error } = await supabase.auth.signUp({
				email,
				password,
			});

			if (error) {
				errorMessage = error.message;
				await supabase.auth.signOut();
				return;
			}

			if (!data || !data.user) {
				console.error(error);
				errorMessage = "An unexpected error occurred";
				return;
			}

			const {data: profileData, error: profileError} = await supabase.from('profiles').insert([
				{ user_id: data.user.id, name, music_styles: musicStyles.map((style) => style.value), instruments: instruments.map((instrument) => instrument.value), level }
			]).select().single();

			if (profileError) {
				errorMessage = profileError.message;
				console.error(profileError, data, profileData, { user_id: data.user.id, name, music_styles: musicStyles.map((style) => style.value), instruments: instruments.map((instrument) => instrument.value), level });
				await supabase.auth.signOut();
				return;
			}

			const geocoding = await (await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${coords.coords.latitude}&lon=${coords.coords.longitude}&zoom=18&addressdetails=1`)).json();

			debug = JSON.stringify({geocoding, coords});

			const {data: locationData, error: locationError} = await supabase.from('locations').insert([
				{ user_id: data.user.id, latitude: coords.coords.latitude, longitude: coords.coords.longitude, city: geocoding.address.town || geocoding.address.city || "UNKNOWN", country: geocoding.address.country || "UNKNOWN" }
			]).select().single();

			if (locationError) {
				errorMessage = locationError.message;
				await supabase.auth.signOut();
				return;
			}

			toast.success("Registration successful");
			setTimeout(() => {
				window.location.href = "/";
			}, 2000);
		} catch (error) {
			if (error instanceof z.ZodError) {
				errorMessage = error.errors[0].message;
			} else {
				errorMessage = "An unexpected error occurred";
			}
		}
	}

	function handleGoogleRegister() {
		// Implement Google registration logic here
		console.log("Google registration clicked");
	}

	function handleAppleRegister() {
		// Implement Apple registration logic here
		console.log("Apple registration clicked");
	}
</script>

<div class="container mx-auto px-4 max-w-md min-h-screen flex flex-col justify-center py-8">
	<!-- {debug} -->
	<Card>
		<CardHeader class="space-y-1">
			<div class="flex items-center justify-center mb-4">
				<Music size={32} class="text-indigo-500" />
				<CardTitle class="text-3xl font-bold ml-2">JaMate</CardTitle>
			</div>
			<CardDescription class="text-center">Create an account to join JaMate</CardDescription>
		</CardHeader>
		<CardContent class="space-y-4">
			{#if errorMessage}
				<Alert variant="destructive">
					<CircleAlert class="h-4 w-4" />
					<AlertTitle>Error</AlertTitle>
					<AlertDescription>{errorMessage}</AlertDescription>
				</Alert>
			{/if}
			<div class="space-y-2">
				<Label for="name">Name</Label>
				<Input id="name" type="text" placeholder="John Doe" bind:value={name} />
			</div>
			<div class="space-y-2">
				<Label for="name">Instruments</Label>
				<Select.Root multiple bind:selected={instruments}>
					<Select.Trigger>
						<Select.Value placeholder="Select all the instruments you play" />
					  </Select.Trigger>
					  <Select.Content>
						<Select.Item value="piano" label="Piano" />
						<Select.Item value="guitar" label="Guitar" />
						<Select.Item value="bass" label="Bass" />
					  </Select.Content>
				</Select.Root>
				<!-- <input hidden bind:value={$formData.email} name={attrs.name} /> -->
			</div>
			<div class="space-y-2">
				<Label for="name">Music styles</Label>
				<Select.Root multiple bind:selected={musicStyles} >
					<Select.Trigger>
						<Select.Value placeholder="Select all the music styles you play" />
					  </Select.Trigger>
					  <Select.Content>
						<Select.Item value="jazz" label="Jazz" />
						<Select.Item value="rock" label="Rock" />
						<Select.Item value="pop" label="Pop" />
					  </Select.Content>
				</Select.Root>
				<!-- <input hidden bind:value={$formData.email} name={attrs.name} /> -->
			</div>
			<div class="space-y-2">
				<Label for="level">Level</Label>
				<RadioGroup.Root class="font-normal" bind:value={level}>
					<div class="flex items-center space-x-2">
						<RadioGroup.Item value="early-begginer" id="option-one" />
						<Label for="option-one">Early begginer</Label>
					</div>
					<div class="flex items-center space-x-2">
						<RadioGroup.Item value="begginer" id="option-two" />
						<Label for="option-two">Begginer</Label>
					</div>
					<div class="flex items-center space-x-2">
						<RadioGroup.Item value="good" id="option-two" />
						<Label for="option-two">Good</Label>
					</div>	
					<div class="flex items-center space-x-2">
						<RadioGroup.Item value="advanced" id="option-two" />
						<Label for="option-two">Advanced</Label>
					</div>	
					<div class="flex items-center space-x-2">
						<RadioGroup.Item value="pro	" id="option-two" />
						<Label for="option-two">Professional</Label>
					</div>	
				</RadioGroup.Root>
			</div>
			<div class="space-y-2">
				<Label for="email">Email</Label>
				<Input id="email" type="email" placeholder="m@example.com" bind:value={email} />
			</div>
			<div class="space-y-2">
				<Label for="password">Password</Label>
				<Input id="password" type="password" bind:value={password} />
			</div>
			<div class="space-y-2">
				<Label for="confirmPassword">Confirm Password</Label>
				<Input id="confirmPassword" type="password" bind:value={confirmPassword} />
			</div>
		</CardContent>
		<CardFooter class="flex flex-col space-y-4">
			<Button class="w-full bg-gradient-to-r from-indigo-500 to-teal-500 hover:bg-gradient-to-l" onclick={handleRegister}>Register</Button>
			<div class="flex justify-between w-full space-x-4">
				<!-- <Button variant="outline" class="w-1/2 flex items-center justify-center" onclick={handleGoogleRegister}>
					<svg class="w-5 h-5 mr-2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
						<path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
						<path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
						<path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
						<path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
					</svg>
					Google
				</Button>
				<Button variant="outline" class="w-1/2 flex items-center justify-center" onclick={handleAppleRegister}>
					<svg xmlns="http://www.w3.org/2000/svg" xml:space="preserve" class="w-5 h-5 mr-2" viewBox="0 0 814 1000">
						<path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"/>
					  </svg>
					Apple
				</Button> -->
			</div>
		</CardFooter>
	</Card>
	<div class="mt-4 text-center">
		<p class="text-sm text-gray-600">
			Already have an account? <a href="/login" class="text-indigo-500 hover:underline">Log in</a>
		</p>
	</div>
	<Toaster />
</div>
