//$('.collapse').on('shown.bs.collapse', function(){
//$(this).parent().find(".glyphicon-plus").removeClass("glyphicon-plus").addClass("glyphicon-minus");
//}).on('hidden.bs.collapse', function(){
//$(this).parent().find(".glyphicon-minus").removeClass("glyphicon-minus").addClass("glyphicon-plus");
//});

// ── FAQ: Category-level icons ─────────────────────────────
$(document).on('show.bs.collapse', '[id^="faq-cat-"]', function () {
  $(this).prev('.faq-category-heading')
         .find('.faq-cat-icon')
         .removeClass('glyphicon-plus')
         .addClass('glyphicon-minus');
});

$(document).on('hide.bs.collapse', '[id^="faq-cat-"]', function () {
  $(this).prev('.faq-category-heading')
         .find('.faq-cat-icon')
         .removeClass('glyphicon-minus')
         .addClass('glyphicon-plus');
});

// ── FAQ: Question-level icons ─────────────────────────────
$(document).on('show.bs.collapse', '.faq > .collapse', function () {
  $(this).closest('.faq')
         .find('.faq-icon')
         .removeClass('glyphicon-plus')
         .addClass('glyphicon-minus');
});

$(document).on('hide.bs.collapse', '.faq > .collapse', function () {
  $(this).closest('.faq')
         .find('.faq-icon')
         .removeClass('glyphicon-minus')
         .addClass('glyphicon-plus');
});