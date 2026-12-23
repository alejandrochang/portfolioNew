// Shows the current Bay Area time next to each location label.
(function () {
	var clocks = document.querySelectorAll('time[data-clock]');
	var format = new Intl.DateTimeFormat('en-US', {
		hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles'
	});
	function tick() {
		var now = new Date();
		clocks.forEach(function (el) {
			el.textContent = format.format(now);
			el.dateTime = now.toISOString();
		});
		setTimeout(tick, 60000 - (now.getTime() % 60000));
	}
	tick();
})();
