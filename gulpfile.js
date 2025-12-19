const { src, dest, series, parallel, watch } = require("gulp");
const sass = require("gulp-dart-sass");
const cleanCSS = require("gulp-clean-css");
const uglify = require("gulp-uglify");
const sourcemaps = require("gulp-sourcemaps");
const del = require("del");
const rename = require("gulp-rename");
const browserSync = require("browser-sync").create();

const paths = {
  html: "app/*.html",
  styles: "app/scss/main.scss",
  scripts: "app/script.js",
  images: "app/img/**/*.*",
  data: "app/data.json",
  dist: "dist",
};

function clean() {
  return del.deleteAsync([paths.dist]);
}

function html() {
  return src(paths.html).pipe(dest(paths.dist));
}

function styles() {
  return src(paths.styles)
    .pipe(sourcemaps.init())
    .pipe(sass().on("error", sass.logError))
    .pipe(cleanCSS())
    .pipe(rename("index.min.css"))
    .pipe(sourcemaps.write("."))
    .pipe(dest(paths.dist + "/css"))
    .pipe(browserSync.stream());
}

function scripts() {
  return src(paths.scripts)
    .pipe(uglify())
    .pipe(dest(paths.dist + "/js"));
}

function images() {
  return src(paths.images).pipe(dest(paths.dist + "/img"));
}

function json() {
  return src(paths.data).pipe(dest(paths.dist));
}

const build = series(
  clean,
  parallel(html, styles, scripts, images, json)
);

function serve() {
  browserSync.init({
    server: {
      baseDir: paths.dist,
    },
    open: false,
  });

  watch("app/scss/**/*.scss", styles);
  watch(paths.html, series(html)).on("change", browserSync.reload);
  watch(paths.scripts, series(scripts)).on("change", browserSync.reload);
  watch(paths.data, series(json)).on("change", browserSync.reload);
}

exports.clean = clean;
exports.build = build;
exports.serve = series(build, serve);
exports.default = exports.serve;
