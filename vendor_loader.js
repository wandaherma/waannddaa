
(function () {
  const head = document.head;

  const styles = [
    "https://mipa.unram.ac.id/wp-content/themes/hello-elementor/assets/css/reset.css",
    "https://mipa.unram.ac.id/wp-content/themes/hello-elementor/assets/css/theme.css",
    "https://mipa.unram.ac.id/wp-content/themes/hello-elementor/assets/css/header-footer.css",

    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/frontend.min.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-3988.css",

    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-image.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-nav-menu.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/modules/sticky.min.css",

    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-link-in-bio-base.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-link-in-bio-var-7.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-mega-menu.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-google_maps.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-heading.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-form.min.css",

    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/lib/animations/styles/fadeIn.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/conditionals/popup.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/lib/animations/styles/fadeInDown.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/feeds-for-youtube/css/sb-youtube-free.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/lib/animations/styles/fadeInUp.min.css",

    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/lib/swiper/v8/css/swiper.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/conditionals/e-swiper.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-slides.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/conditionals/shapes.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-search.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-posts.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-image-carousel.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/lib/animations/styles/e-animation-shrink.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-icon-box.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-video.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor-pro/assets/css/widget-animated-headline.min.css",
    "https://mipa.unram.ac.id/wp-content/plugins/elementor/assets/css/widget-spacer.min.css",

    "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-4041.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-4015.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-4007.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-3995.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/css/post-3332.css",

    "https://mipa.unram.ac.id/wp-content/plugins/tablepress/css/build/default.css",
    "https://mipa.unram.ac.id/wp-content/uploads/fusion-styles/92da0709dd6a73ab890c75cc0a7a4864.min.css",

    "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/poppins.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/overpass.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/varelaround.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/montserrat.css",
    "https://mipa.unram.ac.id/wp-content/uploads/elementor/google-fonts/css/publicsans.css"
  ];

  styles.forEach(href => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.media = "all";
    head.appendChild(link);
  });
})()
