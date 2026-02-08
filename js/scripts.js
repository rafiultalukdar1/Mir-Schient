(function($){
	$(document).ready(function() {	

		// Scroll to Top
		jQuery('.scrolltotop').click(function(){
			jQuery('html').animate({'scrollTop' : '0px'}, 400);
			return false;
		});
		
		jQuery(window).scroll(function(){
			var upto = jQuery(window).scrollTop();
			if(upto > 500) {
				jQuery('.scrolltotop').fadeIn();
			} else {
				jQuery('.scrolltotop').fadeOut();
			}
			if(upto > 50) {
				jQuery(".header-area").addClass("header-fixed");
			}else {
				jQuery(".header-area").removeClass("header-fixed");
			}
		});


		$('.nav-link').on('click', function (e) {
			const targetId = $(this).attr('href').substring(1);
			const target = $('#' + targetId);
		
			$(".nav-link").removeClass("active");
			$(this).addClass("active");
		
			if (target.length) {
				e.preventDefault();
		
				const offset = 65;
				const topPos = target.offset().top - offset;
				$('html, body').animate({ scrollTop: topPos }, 500);
		
				// Dismiss offcanvas properly using Bootstrap's method
				const $offcanvasEl = document.querySelector('.offcanvas.show');
				if ($offcanvasEl) {
					const offcanvasInstance = bootstrap.Offcanvas.getInstance($offcanvasEl);
					if (offcanvasInstance) {
						offcanvasInstance.hide();
					}
				}
			}
		});
		

		$(document).ready(function () {
			const video = $('.flim-video-container video')[0];
		
			$('.pause').click(function () {
			  if (video.paused) {
				video.play();
			  } else {
				video.pause();
			  }
			});
		
			$('.forward-prev').click(function () {
			  video.currentTime = Math.max(0, video.currentTime - 10);
			});
		
			$('.forward-next').click(function () {
			  video.currentTime = Math.min(video.duration, video.currentTime + 10);
			});
		
			$('.play-first-btn').click(function () {
			  video.currentTime = 0;
			  video.play();
			});
		  });
		

		new WOW().init();	
		
		
		
		
		
		
		
		
	});
})(jQuery);