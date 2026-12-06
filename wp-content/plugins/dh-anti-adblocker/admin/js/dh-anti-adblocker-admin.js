(function( $ ) {
	'use strict';

	/**
	 * All of the code for your admin-facing JavaScript source
	 * should reside in this file.
	 *
	 * Note: It has been assumed you will write jQuery code here, so the
	 * $ function reference has been prepared for usage within the scope
	 * of this function.
	 *
	 * This enables you to define handlers, for when the DOM is ready:
	 *
	 * $(function() {
	 *
	 * });
	 *
	 * When the window is loaded:
	 *
	 * $( window ).load(function() {
	 *
	 * });
	 *
	 * ...and/or other possibilities.
	 *
	 * Ideally, it is not considered best practise to attach more than a
	 * single DOM-ready or window-load handler for a particular page.
	 * Although scripts in the WordPress core, Plugins and Themes may be
	 * practising this, we should strive to set a better example in our own work.
	 */

	jQuery(document).ready(function() {
		jQuery(".container .ui.success.message .close").click(function(){
			jQuery(".container .ui.success.message").fadeOut(1000);
		});
	});
/*
	jQuery(document).ready(function () {
		jQuery('.dhadb_enable').click(function() {
		
		if(jQuery('.dhadb_enable').is(":checked"))   
			jQuery(".sembunyikan").removeClass("sembunyikan");
				else
			jQuery(".sembunyikan").addClass("sembunyikan");
		});
	});

*/

	jQuery(document).ready(function () {
		jQuery('#dhadb .dhadb_enable').change(function(){
			var selected_item = $(this).val()

			if(jQuery(this).is(":checked")){
				jQuery("#dhadb .dhadb_options").val("").fadeIn(250).queue(function(next){
					jQuery(this).removeClass("sembunyikan");
					next();
				});
			}else{
				jQuery("#dhadb .dhadb_options").val(selected_item).fadeOut(250).queue(function(next){
					jQuery(this).addClass("sembunyikan");
					next();
				});
			}
		});
	});

	jQuery(document).ready(function () {
		jQuery('#dhadb .dhadb_enabletitle').change(function(){
			var selected_item = $(this).val()

			if(jQuery(this).is(":checked")){
				jQuery("#dhadb .dhadb_title, #dhadb .dhadb_aligntitle").val("").fadeIn(250).queue(function(next){
					jQuery(this).removeClass("sembunyikan");
					next();
				});
			}else{
				jQuery("#dhadb .dhadb_title, #dhadb .dhadb_aligntitle").val(selected_item).fadeOut(250).queue(function(next){
					jQuery(this).addClass("sembunyikan");
					next();
				});
			}
		});
	});
	
	jQuery(document).ready(function () {
		jQuery('#dhadb .dhadb_refreshbutton').change(function(){
			var selected_item = $(this).val()

			if(jQuery(this).is(":checked")){
				jQuery("#dhadb .refreshtext").val("").fadeIn(250).queue(function(next){
					jQuery(this).removeClass("sembunyikan");
					next();
				});
			}else{
				jQuery("#dhadb .refreshtext").val(selected_item).fadeOut(250).queue(function(next){
					jQuery(this).addClass("sembunyikan");
					next();
				});
			}
		});
	});
	
	jQuery(document).ready(function () {
		jQuery('#dhadb .dhadb_closebutton').change(function(){
			var selected_item = $(this).val()

			if(jQuery(this).is(":checked")){
				jQuery("#dhadb .closetext").val("").fadeIn(250).queue(function(next){
					jQuery(this).removeClass("sembunyikan");
					next();
				});
			}else{
				jQuery("#dhadb .closetext").val(selected_item).fadeOut(250).queue(function(next){
					jQuery(this).addClass("sembunyikan");
					next();
				});
			}
		});
	});

	jQuery(document).ready(function ($) { 
		jQuery(".dhadb-color-picker").spectrum({
			showInput: true,
			showButtons: false,
			allowEmpty: true,
			showInitial: true,
			preferredFormat: "hex",
			showPalette: true,
			palette: [
				["#000","#444","#666","#999","#ccc","#eee","#f3f3f3","#fff"],
				["#f00","#f90","#ff0","#0f0","#0ff","#00f","#90f","#f0f"],
				["#f4cccc","#fce5cd","#fff2cc","#d9ead3","#d0e0e3","#cfe2f3","#d9d2e9","#ead1dc"],
				["#ea9999","#f9cb9c","#ffe599","#b6d7a8","#a2c4c9","#9fc5e8","#b4a7d6","#d5a6bd"],
				["#e06666","#f6b26b","#ffd966","#93c47d","#76a5af","#6fa8dc","#8e7cc3","#c27ba0"],
				["#c00","#e69138","#f1c232","#6aa84f","#45818e","#3d85c6","#674ea7","#a64d79"],
				["#900","#b45f06","#bf9000","#38761d","#134f5c","#0b5394","#351c75","#741b47"],
				["#600","#783f04","#7f6000","#274e13","#0c343d","#073763","#20124d","#4c1130"]
    		]
		});
	});

	jQuery(document).ready(function ($) { 
		jQuery(".dhadb-overlay-color-picker").spectrum({
			showAlpha: true,
			showInput: true,
			showButtons: false,
			allowEmpty: true,
			showInitial: true,
			preferredFormat: "rgb",
			showPalette: true,
			palette: [
				["#000","#444","#666","#999","#ccc","#eee","#f3f3f3","#fff"],
				["#f00","#f90","#ff0","#0f0","#0ff","#00f","#90f","#f0f"],
				["#f4cccc","#fce5cd","#fff2cc","#d9ead3","#d0e0e3","#cfe2f3","#d9d2e9","#ead1dc"],
				["#ea9999","#f9cb9c","#ffe599","#b6d7a8","#a2c4c9","#9fc5e8","#b4a7d6","#d5a6bd"],
				["#e06666","#f6b26b","#ffd966","#93c47d","#76a5af","#6fa8dc","#8e7cc3","#c27ba0"],
				["#c00","#e69138","#f1c232","#6aa84f","#45818e","#3d85c6","#674ea7","#a64d79"],
				["#900","#b45f06","#bf9000","#38761d","#134f5c","#0b5394","#351c75","#741b47"],
				["#600","#783f04","#7f6000","#274e13","#0c343d","#073763","#20124d","#4c1130"]
    		]
		});
	});

})( jQuery );