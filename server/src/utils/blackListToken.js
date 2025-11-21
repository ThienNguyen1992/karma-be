const blacklist = new Set();

const addToBlacklist = (token) => {
  blacklist.add(token);
};
function isBlacklisted(token) {
  return blacklist.has(token);
}

function removeBlacklist(token) {
  blacklist.remove(token);
}
module.exports = { addToBlacklist, isBlacklisted, removeBlacklist };
