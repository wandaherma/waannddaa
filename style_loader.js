
(function () {
  const head = document.head;
  const body = document.body;

  /* =======================
     CSS LOADER
  ======================= */
  const styles = [
    { rel: "stylesheet", id: "hello-elementor-css", href: "https://mipa.unram.ac.id/wp-content/themes/hello-elementor/assets/css/reset.css?ver=3.4.4", media: "all" },
    { rel: "stylesheet", id: "hello-elementor-theme-style-css", href: "https://mipa.unram.ac.id/wp-content/themes/hello-elementor/assets/css/theme.css?ver=3.4.4", media: "all" },
    { rel: "stylesheet", id: "hello-elementor-header-footer-css", href: "https://mipa.unram.ac.id/wp-content/themes/hello-elementor/assets/css/header-footer.css?ver=3.4.4", media: "all" },
    { rel: "stylesheet", id: "elementor-frontend-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/frontend.min.css?ver=3.31.2", media: "all" },

    { rel: "stylesheet", id: "elementor-post-3988-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-3988.css?ver=1755774661", media: "all" },
    { rel: "stylesheet", id: "widget-image-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-image.min.css?ver=3.31.2", media: "all" },
    { rel: "stylesheet", id: "widget-nav-menu-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-nav-menu.min.css?ver=3.31.2", media: "all" },
    { rel: "stylesheet", id: "e-sticky-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/modules/sticky.min.css?ver=3.31.2", media: "all" },

    { rel: "stylesheet", id: "widget-link-in-bio-base-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-link-in-bio-base.min.css?ver=3.31.2", media: "all" },
    { rel: "stylesheet", id: "widget-link-in-bio-var-7-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-link-in-bio-var-7.min.css?ver=3.31.2", media: "all" },
    { rel: "stylesheet", id: "widget-mega-menu-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-mega-menu.min.css?ver=3.31.2", media: "all" },
    { rel: "stylesheet", id: "widget-google_maps-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-google_maps.min.css?ver=3.31.2", media: "all" },
    { rel: "stylesheet", id: "widget-heading-css", href: "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-heading.min.css?ver=3.31.2", media: "all" },

    { rel: "stylesheet", id: "sby-styles-css", href: "https://mipa.unram.ac.id/wp-content/plugins/feeds-for-youtube/css/sb-youtube-free.min.css?ver=2.4.0", media: "all" },
    { rel: "stylesheet", id: "elementor-post-4015-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-4015.css?ver=1762993795", media: "all" },
    { rel: "stylesheet", id: "elementor-post-4007-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-4007.css?ver=1756362720", media: "all" },

    { rel: "stylesheet", id: "tablepress-default-css", href: "https://mipa.unram.ac.id/wp-content/plugins/tablepress/css/build/default.css?ver=3.2.1", media: "all" },
    { rel: "stylesheet", id: "fusion-dynamic-css-css", href: "https://mipa.unram.ac.id/wp-content/uploads/fusion-styles/92da0709dd6a73ab890c75cc0a7a4864.min.css?ver=3.1", media: "all" },

    { rel: "stylesheet", id: "elementor-gf-local-poppins-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/poppins.css?ver=1755667924", media: "all" },
    { rel: "stylesheet", id: "elementor-gf-local-overpass-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/overpass.css?ver=1755667939", media: "all" },
    { rel: "stylesheet", id: "elementor-gf-local-varelaround-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/varelaround.css?ver=1755668825", media: "all" },
    { rel: "stylesheet", id: "elementor-gf-local-montserrat-css", href: "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/montserrat.css?ver=1755668840", media: "all" }
  ];

  styles.forEach(attrs => {
    const link = document.createElement("link");
    Object.keys(attrs).forEach(key => link.setAttribute(key, attrs[key]));
    head.appendChild(link);
  });

  /* =======================
     JS LOADER
  ======================= */
  const scripts = [
    { src: "https://mipa.unram.ac.id/wp-includes/js/jquery/jquery.min.js?ver=3.7.1", id: "jquery-core-js" },
    { src: "https://mipa.unram.ac.id/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1", id: "jquery-migrate-js" }
  ];

  scripts.forEach(attrs => {
    const script = document.createElement("script");
    Object.keys(attrs).forEach(key => script.setAttribute(key, attrs[key]));
    script.defer = true;
    body.appendChild(script);
  });

})();

