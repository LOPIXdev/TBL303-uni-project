
var gulp = require("gulp");
var sass = require('gulp-sass')(require('sass'));
var del = require('del');
var sourcemaps = require("gulp-sourcemaps");
var merge = require("merge-stream");
var autoprefixer = require("gulp-autoprefixer");
var fileinclude = require("gulp-file-include");
var browsersync = require("browser-sync");
const { Transform } = require("node:stream");

// =======================================================
// -----------   Mantis Theme Configuration  -----------
// =======================================================

const preset_theme = 'preset-1'; // [ preset-1 to preset-10 ]
const dark_layout = 'false'; // [ false , true , default ]
const rtl_layout = 'false'; // [ false , true ]
const box_container = 'false'; // [ false , true ]
const font_name = 'Public-Sans'; // [ Roboto, Poppins, Inter, Public-Sans ]

const version = 'v2.0.0';

// =======================================================

function compileSass(withSourceMaps) {
  var styles = gulp.src("src/assets/scss/*.scss");
  if (withSourceMaps) styles = styles.pipe(sourcemaps.init());
  styles = styles.pipe(sass()).pipe(autoprefixer());
  if (withSourceMaps) styles = styles.pipe(sourcemaps.write());
  return styles.pipe(gulp.dest("dist/assets/css"));
}

gulp.task("sass", () => compileSass(true));
gulp.task("sass-prod", () => compileSass(false));

function withoutMissingSourceMaps() {
  return new Transform({
    objectMode: true,
    transform(file, encoding, callback) {
      const footer = /\r?\n?(?:\/\/[#@]\s*sourceMappingURL=[^\r\n]+|\/\*[#@]\s*sourceMappingURL=[^\r\n]*?\*\/)\s*$/;
      if (file.isBuffer()) file.contents = Buffer.from(file.contents.toString().replace(footer, "\n"));
      callback(null, file);
    }
  });
}

//  [ Copy assets ] start
gulp.task("build", function () {
  var required_libs = {
    js: [
      "node_modules/bootstrap/dist/js/bootstrap.min.js",
      "node_modules/@popperjs/core/dist/umd/popper.min.js",
      "node_modules/simplebar/dist/simplebar.min.js",
      "node_modules/feather-icons/dist/feather.min.js",
      "node_modules/clipboard/dist/clipboard.min.js",
      "node_modules/apexcharts/dist/apexcharts.min.js",
    ],
    css: [
      "node_modules/bootstrap/dist/css/bootstrap.min.css",
    ],
  };
  const plugins = Object.entries(required_libs).map(([type, sources]) =>
    gulp.src(sources).pipe(withoutMissingSourceMaps()).pipe(gulp.dest("dist/assets/" + type + "/plugins"))
  );
  const assets = gulp
    .src(["src/assets/**/*.*", "!src/assets/scss/**/*.*"])
    .pipe(gulp.dest("dist/assets"));

  return merge(assets, ...plugins);
});
//  [ Copy assets ] end

//  [ build html ] start
if (rtl_layout == "true") {
  var rtltemp = "rtl"
} else {
  var rtltemp = "ltr"
}

if (dark_layout == 'true') {
  var darklayouttemp = "dark"
} else {
  var darklayouttemp = "light"
}

const layout = {
  pc_preset_theme: preset_theme,
  pc_dark_layout: dark_layout,
  pc_rtl_layout: rtl_layout,
  pc_box_container: box_container,
  pc_theme_version: version,
  font_name : font_name,
  bodySetup: 'data-pc-preset="' + preset_theme + '" data-pc-direction="' + rtltemp + '" data-pc-theme="' + darklayouttemp + '"',
};

const htmlEntries = ["src/html/**/*.html", "!src/html/_partials/**"];
const scriptSources = "src/assets/js/**/*.{js,mjs}";

gulp.task("build-html", function () {
  return gulp
    .src(htmlEntries)
    .pipe(
      fileinclude({
        context: { ...layout },
        prefix: "@@",
        basepath: "@file",
        indent: true,
      })
    )
    .pipe(gulp.dest("dist"));
});
//  [ build html ] end

//  [ build js ] start
gulp.task("build-js", function () {
  return gulp.src(scriptSources).pipe(gulp.dest("dist/assets/js"));
});
//  [ build js ] end

//  [ browser reload ] start
gulp.task("browserSync", function () {
  browsersync.init({
    server: "dist/",
    listen: "127.0.0.1",
    ui: false,
    notify: false,
  });
});
//  [ browser reload ] end

gulp.task("cleandist", function (callback) {
  del.sync(["dist/*/"]);
  callback();
});

//  [ watch ] start
gulp.task("watch", function () {
  gulp
    .watch("src/assets/scss/**/*.scss", gulp.series("sass"))
    .on("change", browsersync.reload);
  gulp
    .watch(scriptSources, gulp.series("build-js"))
    .on("change", browsersync.reload);
  gulp
    .watch("src/html/**/*.html", gulp.series("build-html"))
    .on("change", browsersync.reload);
  gulp
    .watch("src/assets/{images,fonts}/**/*", gulp.series("build"))
    .on("change", browsersync.reload);
});
//  [ watch ] start
const compile = gulp.parallel("browserSync", "watch");
//  [ Default task ] start
gulp.task(
  "default",
  gulp.series("cleandist", "build", "sass", "build-js", "build-html", compile)
);
//  [ Default task ] end

// build in production mode
gulp.task(
  "build-prod",
  gulp.series("cleandist", "build", "sass-prod", "build-js", "build-html")
);
