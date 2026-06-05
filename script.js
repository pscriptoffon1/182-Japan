$(document).ready(function() {
    
    $('.ball1').animate({
        width: '150vw',
        height: '150vw',
    }, 2000);

    setTimeout(function() {
        $('.ball2').animate({
            width: '150vw',
            height: '150vw',
        }, 2000);

        setTimeout(function() {
        
            $('.lorem1, .lorem2, .lorem3, .japan, .fl1, .fl2, .fl3, .lorem11, .lorem22, .lorem33').css('opacity', '1');

            $('.ball3').animate({
                width: '25%', 
                height: '50%',
                opacity: '1'
            }, 1000);

        
            $('.lorem11').delay(1000).animate({
                width: '0%', 
                height: '0%',
                opacity: '0' 
            }, 1000); 

               $('.lorem22').delay(1500).animate({
                width: '0%', 
                height: '0%',
                opacity: '0' 
            }, 1000); 

             $('.lorem33').delay(2000).animate({
                width: '0%', 
                height: '0%',
                opacity: '0' 
            }, 1000); 

        }, 1500);

    }, 1000);
    
});