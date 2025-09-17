<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	
	let { children } = $props();

	if (typeof window !== 'undefined') {
		const isMobile = window.innerWidth <= 768;
		const isOnMobileRoute = window.location.pathname.startsWith('/mobile');
		if (isMobile && !isOnMobileRoute) {
			window.location.href = '/mobile';
		} else if (!isMobile && isOnMobileRoute) {
			window.location.href = '/';
		}
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children?.()}
