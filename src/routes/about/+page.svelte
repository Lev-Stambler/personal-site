<svelte:head>
	<title>About - Lev Stambler</title>
	<meta name="description" content="About Lev Stambler" />
</svelte:head>

<div class="text-column">
	<h1>About</h1>

	<section class="about-section">
		<p>
			I run <a href="https://tearlabs.ai">Tear Labs</a>. My PhD at UMD, somewhere between AI and quantum computing, is on pause.
		</p>
		<p>
			Before that I did quantum crypto research at <a href="https://neverlocal.com/">NeverLocal</a>, consulted for crypto and AI startups, and interned at the Ethereum Foundation, Google, and a few startups.
		</p>
	</section>

	<section class="about-section">
		<ul>
			<li>Tea over coffee. If we're at the same conference, let's get some.</li>
			<li>I like drawing math.</li>
			<li>I like learning about all sorts of things.</li>
		</ul>
	</section>

	<p class="easter-egg">
		<a href="/curious" class="subtle-link" title="for the curious">...</a>
	</p>
</div>

<style>
	.about-section {
		margin-bottom: 2rem;
	}

	.about-section h2 {
		text-align: left;
		font-size: 1.4rem;
		margin-bottom: 0.5rem;
	}

	.about-section li {
		padding: 0.3rem 0;
	}

	.easter-egg {
		text-align: center;
		margin-top: 3rem;
	}

	.subtle-link {
		color: transparent;
		text-decoration: none;
		cursor: default;
		transition: color 0.3s ease;
		font-size: 1.5rem;
		letter-spacing: 0.3em;
	}

	.subtle-link:hover {
		color: var(--color-theme-2);
		cursor: pointer;
		text-decoration: none;
	}
</style>
