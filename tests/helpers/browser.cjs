const fs = require('node:fs');
const path = require('node:path');

function browserExecutable() {
  const override = process.env.BROWSER_PATH || process.env.BRAVE_PATH;
  if (override) {
    if (!fs.existsSync(override))
      throw new Error('The configured browser executable does not exist');
    return override;
  }

  const candidates =
    process.platform === 'win32'
      ? [process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)'], process.env.LOCALAPPDATA]
          .filter(Boolean)
          .map((base) => path.join(base, 'BraveSoftware/Brave-Browser/Application/brave.exe'))
      : process.platform === 'darwin'
        ? ['/Applications/Brave Browser.app/Contents/MacOS/Brave Browser']
        : ['/usr/bin/brave-browser', '/usr/bin/brave', '/opt/brave.com/brave/brave-browser'];
  const executable = candidates.find((file) => fs.existsSync(file));
  if (!executable) throw new Error('Brave was not found. Set BRAVE_PATH to its executable.');
  return executable;
}

const extensionRoot = path.resolve(__dirname, '../..');

function browserOptions(viewport, extra = {}) {
  return {
    executablePath: browserExecutable(),
    headless: true,
    viewport,
    ignoreDefaultArgs: ['--disable-extensions'],
    args: [`--disable-extensions-except=${extensionRoot}`, `--load-extension=${extensionRoot}`],
    ...extra,
  };
}

module.exports = { browserOptions };
