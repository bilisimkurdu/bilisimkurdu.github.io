(function ($) {

"use strict";


function moveTheNavbarAround() {
	if ($(window).width() <= 991 && !$('.mobile-menu-wrapper .mauer-navbar').length) {
		$('.mauer-navbar').appendTo($('.mobile-menu-wrapper'));
	}
	else if ($(window).width() > 991 && !$('.menu-wrapper .mauer-navbar').length) {
		$('.mauer-navbar').appendTo($('.menu-wrapper'));
	}
}


function adjustStickyFooter() {
	var footerHeight = $('.footer-wrapper').outerHeight();
	$('body').css('margin-bottom', footerHeight + 'px');
	$('#footer').css('height', footerHeight + 'px');
}


function adjustHtmlMinHeight() {
	if($('body').hasClass('admin-bar')) {
		$('html').css('min-height', $(window).height() - $('#wpadminbar').height() + 'px');
	}
}

function adjustAdminBarPositioning() {
	if ($(window).width() <= 600) {
		$('#wpadminbar').css('position','fixed');
	}
}

function searchPopupController() {
	$(".search-popup-opener").click(function(e){
		e.preventDefault();
		$(".search-popup").addClass('shown');
		$('.section-menu-stripe, .section-logo-area, .section-main-content, .section-footer').addClass('mauer-blur-filter');
		setTimeout(function(){
			$(".search-popup #s").focus();
		}, 200); // needs to be greater than the animation duration
	});

	$(".search-popup-closer").click(function(e){
		e.preventDefault();
		$(".search-popup").removeClass('shown');
		$('.section-menu-stripe, .section-logo-area, .section-main-content, .section-footer').removeClass('mauer-blur-filter');
	});

	$(document).keydown(function(e) {
		if (e.keyCode == 27) {
			$(".search-popup").removeClass('shown');
			$('.section-menu-stripe, .section-logo-area, .section-main-content, .section-footer').removeClass('mauer-blur-filter');
		}
	});
}


function adjustSearchPopupOffset() {
	if($('body').hasClass('admin-bar')) {
		$('.search-popup').css('top', $('#wpadminbar').height() + 'px');
	}
}


function commentFormHighlightNextBorder() {

	$('.comment-respond p.comment-form-author input')
		.mouseenter(function() {
			var urlInput = $(this).closest('p.comment-form-author').next('p.comment-form-email').find('input');
			if (!urlInput.hasClass('mouse-in-the-preceding-input')) {urlInput.addClass(('mouse-in-the-preceding-input'));}
		})
		.mouseleave(function() {
			var urlInput = $(this).closest('p.comment-form-author').next('p.comment-form-email').find('input');
			if (urlInput.hasClass('mouse-in-the-preceding-input')) {urlInput.removeClass(('mouse-in-the-preceding-input'));}
		})
		.focus(function() {
			var urlInput = $(this).closest('p.comment-form-author').next('p.comment-form-email').find('input');
			if (!urlInput.hasClass('focus-on-the-preceding-input')) {urlInput.addClass(('focus-on-the-preceding-input'));}
		})
		.focusout(function() {
			var urlInput = $(this).closest('p.comment-form-author').next('p.comment-form-email').find('input');
			if (urlInput.hasClass('focus-on-the-preceding-input')) {urlInput.removeClass(('focus-on-the-preceding-input'));}
		});

	$('.comment-respond p.comment-form-email input')
		.mouseenter(function() {
			var urlInput = $(this).closest('p.comment-form-email').next('p.comment-form-url').find('input');
			if (!urlInput.hasClass('mouse-in-the-preceding-input')) {urlInput.addClass(('mouse-in-the-preceding-input'));}
		})
		.mouseleave(function() {
			var urlInput = $(this).closest('p.comment-form-email').next('p.comment-form-url').find('input');
			if (urlInput.hasClass('mouse-in-the-preceding-input')) {urlInput.removeClass(('mouse-in-the-preceding-input'));}
		})
		.focus(function() {
			var urlInput = $(this).closest('p.comment-form-email').next('p.comment-form-url').find('input');
			if (!urlInput.hasClass('focus-on-the-preceding-input')) {urlInput.addClass(('focus-on-the-preceding-input'));}
		})
		.focusout(function() {
			var urlInput = $(this).closest('p.comment-form-email').next('p.comment-form-url').find('input');
			if (urlInput.hasClass('focus-on-the-preceding-input')) {urlInput.removeClass(('focus-on-the-preceding-input'));}
		});

}


function adjustEmbeddediFrameDimensions() {
	// preserve aspect ratio of all iframes that have width and height attributes set.
	$("iframe").each(function(i){
		if ( $.isNumeric($(this).attr("width")) && $.isNumeric($(this).attr("height")) ) {
			var aspectRatio = $(this).attr("width") / $(this).attr("height");
			$(this).height( $(this).width() / aspectRatio );
		}
	});
}


function adjustWidths() {
	if ($('.alignwide-width-reference').length) {
		$('.entry-full .alignwide').each(function(){
			var targetElement = $(this);
			var sideMargin = ($('.standard-width-reference').width() - $('.alignwide-width-reference').width()) / 2;
			targetElement.css('margin-left', sideMargin + 'px').css('margin-right', sideMargin + 'px');

		});
	}
	if ($('.alignfull-width-reference').length) {
		$('.entry-full .alignfull').each(function(){
			var targetElement = $(this);
			var sideMargin = ($('.standard-width-reference').width() - $('.alignfull-width-reference').width()) / 2;
			targetElement.css('margin-left', sideMargin + 'px').css('margin-right', sideMargin + 'px');

		});
	}
}


// Inspired by Justin Hileman's snippet, http://justinhileman.info/article/a-jquery-widont-snippet/
function noOrphans() {
	var run = function(selector) {
		$(selector).each(function() {
			$(this).html($(this).html().replace(/\s([^\s<]{0,6})\s*$/,'<span class="hide-below-450"> </span><span class="show-above-450">&nbsp;</span>$1'));
		});
	}
	// running these separately as intersecting selectors like 'h1, h1 a' would not work on a single run.
	run('h1, h2, h3, h4, h5, h6');
	run('.entry-title a');
	run('.entry-excerpt p');
}


function propagatePswpShareClick() {
	$('body').on('click', '.pswp__share-tooltip>a>i.fa', function(){
		$(this).closest('a').click();
	});
}




$(document).ready(function() {
	moveTheNavbarAround();
	adjustHtmlMinHeight();
	adjustSearchPopupOffset();
	searchPopupController();
	adjustStickyFooter();
	commentFormHighlightNextBorder();
	adjustAdminBarPositioning();
	adjustWidths();
	noOrphans();
	propagatePswpShareClick();
});


var lastRecordedWidth = $(window).width();

$(window).resize(function(){
	if ($(window).width()!=lastRecordedWidth) {
		moveTheNavbarAround();
		adjustWidths();
		lastRecordedWidth = $(window).width();
	}
	adjustHtmlMinHeight();
	adjustEmbeddediFrameDimensions();
	setTimeout(adjustStickyFooter, 100);
	adjustSearchPopupOffset();
	adjustAdminBarPositioning();
});

$(window).load(function(){
	autosize($('textarea'));
	adjustEmbeddediFrameDimensions();
	$(".mauer-preloader").addClass("mauer-preloader-hidden");
});


})(jQuery);
