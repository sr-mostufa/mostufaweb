$(function () {
    "use strict";

    // typed js start
    // var typed = new Typed('.typed', {
    //     strings: [
    //         'Web Designer',
    //         'Web Developer',
    //         'Freelncer'
            
    //     ],
    //     typeSpeed: 80,
    //     backSpeed: 85,
    //     loop: true
    // });


    // Menu fix js start
    $(window).scroll(function () {
        var scrolling = $(this).scrollTop();

        if (scrolling > 100) {
            $('.main_menu').addClass('menu_fix');
        }
        else {
            $('.main_menu').removeClass('menu_fix');
        }


    });


    // type js start
 // type js start
 var typed = new Typed('#typed', {
    stringsElement: '#typed-strings', 
    backDelay: 500,
    loop: true,
    typeSpeed: 100,
    backSpeed: 70,
    smartBackspace: true, // this is a default
  });



    // back to top js start
    $('.backtop').click(function () {
        $('html, body').animate({
            scrollTop: 0,
        }, 2000);
    });

    $(window).scroll(function () {
        var scrolling = $(this).scrollTop();

        if (scrolling > 200) {
            $('.backtop').fadeIn();
        }
        else {
            $('.backtop').fadeOut();
        }


    });


        // protfolio-sliding effect js
        $('.prot_slider').slick({
            slidesToShow: 3,
            slidesToScroll: 3,
            autoplay: false,
            autoplaySpeed: 2500,
            rows: 2,
            arrows: true,
            prevArrow: '<i class="fas fa-chevron-left prv_arr"></i>',
            nextArrow: '<i class="fas fa-chevron-right nxt_arr"></i>',
            
          });





        // text-sliding effect js
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                console.log(entry)
                if(entry.isIntersecting){
                    entry.target.classList.add('show');

                }else{
                    entry.target.classList.remove('show');
                }
              
            });
        });

    const hiddenElements = document.querySelectorAll('.hidden');
    const hidden2Elements = document.querySelectorAll('.hidden2');
    hiddenElements.forEach((el) => observer.observe(el));
    hidden2Elements.forEach((el) => observer.observe(el));




    // Pre loader js
     $(window).on('load', function () {
         $('.pre_loader').delay(500).fadeOut();
     });

    
//////////////////////////////////////// protfolio pop images////////////////////////////////////////////////
     
    // protfolio 1 images
    $('#click',).on('click', function () {
        Swal.fire({
            imageUrl: 'images/prot_1.png', 
            imageHeight: 2000,
            
        
        })
    })
    // protfolio 2 images
    $('#click1').on('click', function () {
        Swal.fire({
            imageUrl: 'images/prot_2.png',
            imageHeight: 2000,
    
        })
    })
    // protfolio 3 images
    $('#click2').on('click', function () {
        Swal.fire({
            imageUrl: 'images/prot_3.png',
            imageHeight: 2000,

        })
    })
    // protfolio 4 images
    $('#click3').on('click', function () {
        Swal.fire({
            imageUrl: 'images/prot_4.png',
            imageHeight: 2000,

        })
    })
    // protfolio 5 images
    $('#click4').on('click', function () {
        Swal.fire({
            imageUrl: 'images/prot_5.png',
            imageHeight: 2000,

        })
    })
    // protfolio 6 images
    $('#click5').on('click', function () {
        Swal.fire({
            imageUrl: 'images/prot_6.png',
            imageHeight: 2000,

        })
    })
//////////////////////////////////////// protfolio pop images////////////////////////////////////////////////
//Parallax & fade on scroll	
	
	function scrollBanner() {
	  $(document).on('scroll', function(){
		var scrollPos = $(this).scrollTop();
		$('.parallax-fade-top').css({
		  'top' : (scrollPos/2.8)+'px',
		  'opacity' : 1-(scrollPos/600)
		});
	  });    
	}
	scrollBanner();	
    
	//Page cursors

    document.getElementsByTagName("body")[0].addEventListener("mousemove", function(n) {
        t.style.left = n.clientX + "px", 
		t.style.top = n.clientY + "px", 
		e.style.left = n.clientX + "px", 
		e.style.top = n.clientY + "px", 
		i.style.left = n.clientX + "px", 
		i.style.top = n.clientY + "px"
    });
    var t = document.getElementById("cursor"),
        e = document.getElementById("cursor2"),
        i = document.getElementById("cursor3");
    function n(t) {
        e.classList.add("hover"), i.classList.add("hover")
    }
    function s(t) {
        e.classList.remove("hover"), i.classList.remove("hover")
    }
    s();
    for (var r = document.querySelectorAll(".hover-target"), a = r.length - 1; a >= 0; a--) {
        o(r[a])
    }
    function o(t) {
        t.addEventListener("mouseover", n), t.addEventListener("mouseout", s)
    }
		
	$(document).ready(function(){"use strict";
	
		//Scroll indicator
		
		var progressPath = document.querySelector('.progress-wrap path');
		var pathLength = progressPath.getTotalLength();
		progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
		progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
		progressPath.style.strokeDashoffset = pathLength;
		progressPath.getBoundingClientRect();
		progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';		
		var updateProgress = function () {
			var scroll = $(window).scrollTop();
			var height = $(document).height() - $(window).height();
			var progress = pathLength - (scroll * pathLength / height);
			progressPath.style.strokeDashoffset = progress;
		}
		updateProgress();
		$(window).scroll(updateProgress);
		
		
	});
});