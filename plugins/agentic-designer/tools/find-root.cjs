// Resolve the project root from any folder: the project root itself, agentic-designer-work/, or a subfolder.
const fs = require('fs'), path = require('path');
module.exports = function findRoot(start) {
  let d = path.resolve(start || process.env.CLAUDE_PROJECT_DIR || process.cwd());
  if (path.basename(d) === 'agentic-designer-work') d = path.dirname(d);
  for (let i = 0; i < 6; i++) { if (fs.existsSync(path.join(d, 'agentic-designer-work'))) return d; const up = path.dirname(d); if (up === d) break; d = up; }
  return path.resolve(start || process.cwd());
};
