// Opens the Follow list for anyone who arrives on slimbusstudios.com/#follow.
const list = document.getElementById('follow');
function openFromLink() {
  if (location.hash === '#follow' && !list.matches(':popover-open')) list.showPopover();
}
openFromLink();
addEventListener('hashchange', openFromLink);
