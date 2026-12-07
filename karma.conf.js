// Karma configuration file, see link for more information
// https://karma-runner.github.io/1.0/config/configuration-file.html
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const firefoxPaths = [
  process.env.FIREFOX_BIN,
  process.env.PROGRAMFILES && path.join(process.env.PROGRAMFILES, 'Mozilla Firefox', 'firefox.exe'),
  process.env['PROGRAMFILES(X86)'] && path.join(process.env['PROGRAMFILES(X86)'], 'Mozilla Firefox', 'firefox.exe')
].filter(Boolean);

let firefoxInPath = false;
try {
  execFileSync(process.platform === 'win32' ? 'where.exe' : 'which', [
    process.platform === 'win32' ? 'firefox.exe' : 'firefox'
  ], { stdio: 'ignore' });
  firefoxInPath = true;
} catch {
  firefoxInPath = false;
}

const hasFirefox = firefoxInPath || firefoxPaths.some((binaryPath) => fs.existsSync(binaryPath));
const browser = process.env.KARMA_BROWSER || (process.env.CI || !hasFirefox ? 'ChromeHeadless' : 'Firefox');

module.exports = function (config) {
  config.set({
    basePath: '',
    frameworks: ['jasmine', '@angular-devkit/build-angular'],
    plugins: [
      require('karma-chrome-launcher'),
      require('karma-firefox-launcher'),
      require('karma-jasmine'),
      require('karma-jasmine-html-reporter'),
      require('karma-coverage'),
      require('@angular-devkit/build-angular/plugins/karma')
    ],
    client: {
      jasmine: {
        // you can add configuration options for Jasmine here
        // the possible options are listed at https://jasmine.github.io/api/edge/Configuration.html
        // for example, you can disable the random execution with `random: false`
        // or set a specific seed with `seed: 4321`
      },
      clearContext: false // leave Jasmine Spec Runner output visible in browser
    },
    jasmineHtmlReporter: {
      suppressAll: true // removes the duplicated traces
    },
    coverageReporter: {
      dir: require('path').join(__dirname, './coverage/olympic-games-starter'),
      subdir: '.',
      reporters: [
        { type: 'html' },
        { type: 'text-summary' }
      ]
    },
    reporters: ['progress', 'kjhtml'],
    port: 9876,
    colors: true,
    logLevel: config.LOG_INFO,
    autoWatch: !process.env.CI,
    browsers: [browser],
    singleRun: Boolean(process.env.CI),
    restartOnFileChange: true
  });
};
