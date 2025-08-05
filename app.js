const genres =["racing","shooter","adventure","action","rpg","puzzle"]

function checkActualSlider(actualSlide,param){
    if (actualSlide == 0) {
        $(".sliderPrevButton").hide();
        $(".sliderNextButton").show();
        $("li[data-index='0']").css("background-color","white");
        $("li[data-index='0']").siblings().css("background-color","");
        $("div[data-index='0']").show();
        $("div[data-index='0']").siblings().hide();
    } else if (actualSlide == 1) {
        $(".sliderPrevButton").show();
        $(".sliderNextButton").show();
        $("li[data-index='1']").css("background-color","white");
        $("li[data-index='1']").siblings().css("background-color","");
        $("div[data-index='1']").show();
        $("div[data-index='1']").siblings().hide();
    } else if (actualSlide == 2) {
        $(".sliderPrevButton").show();
        $(".sliderNextButton").hide()
        $("li[data-index='2']").css("background-color","white");
        $("li[data-index='2']").siblings().css("background-color","");
        $("div[data-index='2']").show();
        $("div[data-index='2']").siblings().hide();        
    } 
}

function renderSearchResult(element, value){
    var resultRow = $("<li></li>");
    resultRow.addClass("resultRow");
    
    let text = element.name+" - "+element.producer;
    resultRow.text(text);
    $(".tableOfResults").append(resultRow);

    resultRow.click(function(){
        window.location.href = 'gameSite.html'+`#${element.id}`
    })
}

function renderSearchResultGenre(element){
    var resultRow = $("<li></li>");
    resultRow.addClass("resultRow resultRowGenre");

    resultRow.text(element.toUpperCase() + " Games");
    $(".tableOfResults").append(resultRow);

    resultRow.click(function(){
        window.location.href = 'games.html'+`#${element}`
    })
}

function dayOffer(){
    $.getJSON('./games.json')
    .done(function(data){
        $.each(data, function(index){
            if( data[index].day_offer == true){
                $(".dayOfferBackground").attr("src", data[index].background_image)
                $(".dayOfferCover").attr("src", data[index].cover_image);
                $(".productName").text(data[index].name);
                $(".productFormat").text(data[index].format);
                $(".price").text(data[index].price + " PLN");
                $(".discount").text(data[index].discount + "%");
                $(".promoPrice").text((data[index].price * ((100-data[index].discount)/100))+" PLN");
                if($(window).width()<950){
                    $(".dayOffer").css("background-image", "url("+data[index].background_image+")" )
                    $(".dayOffer").css("background-position", "center" )
                    $(".dayOffer").css("background-size", "cover" )


                }else {
                    $(".dayOffer").css("background-image", "" )
                    $(".dayOfferBackgroundCnt").css("display", "block");
                    $(".dayOffer").css("height", "auto");   

                }

                function lz(i) {
                    return `${i}`.padStart(2, "0");
                }  
                setInterval(()=>{
                    const now = new Date();
                    $(".timeCounterHr").text(lz(23 - now.getHours()));
                    $(".timeCounterMin").text(lz(59- now.getMinutes()));
                    $(".timeCounterSec").text(lz(59 - now.getSeconds()));
                },1000); 
                
            }
                    
        })
         if($(window).width()<950){
            $(".dayOfferBackgroundCnt").css("display", "none");
            $(".dayOffer").css("height", "55vh");            
         }
    }).fail( function(){
        console.log("fail")
    }).always( function(){
         
    }); 
   }


   function promotions() {

         $.getJSON('./games.json')
        .done(function(data){
            $(".promotionSlide").remove();
            $(".promoNavigatorList").empty();
            let promotions = [];

            $.each(data, function(index){
                if(data[index].promotion == true){
                    promotions.push(data[index])
                }
            })
            let slideIndex = -1;
            let itemsInSlide;
        if($(window).width() > 1300){
             itemsInSlide = 6;
        } else if($(window).width() > 930 && $(window).width() < 1300){
            itemsInSlide = 4
        }else {itemsInSlide = 2}

        let slidesCounter = Math.ceil(promotions.length/itemsInSlide);
        let screenWidth = `${slidesCounter*100}vw`
        
        $(".promotionsCnt").css("width", screenWidth);

        $.each(promotions, function(index){
                if(index == 0 || index % itemsInSlide == 0){
                slideIndex ++;

                var promotionSlide = $("<div></div>");
                promotionSlide.addClass("promotionSlide");
                $(".promotionsCnt").append(promotionSlide);
                promotionSlide.attr("slide-index",slideIndex);

                var promoSlideIndex = $("<li></li>");
                promoSlideIndex.addClass("promoSlideIndex");
                promoSlideIndex.attr("data-index", slideIndex);
                $(".promoNavigatorList").append(promoSlideIndex);    
            }

            var promotionItem = $("<div></div>");
            promotionItem.addClass("promotionItem");

            var promotionImgCnt = $("<figure></figure>");
            promotionImgCnt.addClass("promotionImgCnt");
            $(promotionItem).append(promotionImgCnt);

            var promotionItemCover = $("<img></img>");
            promotionItemCover.addClass("promotionItemCover");
            promotionItemCover.attr("src", promotions[index].cover_image);
            promotionImgCnt.append(promotionItemCover);

            var promotionItemDesc = $("<div></div>");
            promotionItemDesc.addClass("promotionItemDesc");
            promotionItem.append(promotionItemDesc);

            var promotionItemName = $("<span></span>");
            promotionItemName.addClass("promotionItemName");
            promotionItemName.text(promotions[index].name);
            promotionItemDesc.append(promotionItemName);

            var promotionItemLowerPrice = $("<span></span>");
            promotionItemLowerPrice.addClass("promotionItemLowerPrice");
            promotionItemLowerPrice.text((Math.round(promotions[index].price - promotions[index].price * (promotions[index].discount/100)))+" PLN");
            promotionItemDesc.append(promotionItemLowerPrice);

            var discountCnt = $("<div></div>");
            discountCnt.addClass("discountCnt");
            promotionItemDesc.append(discountCnt);

            var promotionItemRegularPrice = $("<span></span>");
            promotionItemRegularPrice.addClass("promotionItemRegularPrice");
            promotionItemRegularPrice.text(promotions[index].price+ " PLN");
            discountCnt.append(promotionItemRegularPrice);

            var promotionDiscount = $("<span></span>");
            promotionDiscount.addClass("promotionDiscount");
            promotionDiscount.text(promotions[index].discount +" %")
            discountCnt.append(promotionDiscount);

            if(promotions[index].day_offer == true){
                var dayOffer = $("<span></span>");
                dayOffer.addClass("promoDayOffer");
                dayOffer.text("DAY OFFER");
                promotionItem.append(dayOffer);
            }

            $(`.promotionSlide[slide-index=${slideIndex}]`).append(promotionItem);
                promotionItem.click(function(){
                window.location.href = './gameSite.html'+`#${promotions[index].id}`
            })
        })
        return slidesCounter;


        }).fail( function(){
            console.log("fail")
        }).always( function(){
            $(".promoSlideIndex").click(function(){
                let actualPromoSlide = $(this).attr("data-index");
                $(this).css("background-color","black");
                $(this).siblings().css("background-color","white")
                checkActualPromoSlide(actualPromoSlide,$(".promotionSlide").length);     
            })
            
                
        });       
   }

   function checkActualPromoSlide(actualPromoSlide, slidesCounter){
    $(".promotionsCnt").css("transform",`translateX(${actualPromoSlide*(-100)}vw)`)
    if(actualPromoSlide == 0){
        $(".promoPrevButton").hide();
        $(".promoNextButton").show();
    } else if(actualPromoSlide > 0 && actualPromoSlide < slidesCounter-1){
        $(".promoPrevButton").show();
        $(".promoNextButton").show();
    }   else if(actualPromoSlide == slidesCounter-1) {
        $(".promoNextButton").hide();
        $(".promoPrevButton").show();
    }
    $(`.promoSlideIndex[data-index=${actualPromoSlide}]`).css("background-color","black");
    $(`.promoSlideIndex[data-index=${actualPromoSlide}]`).siblings().css("background-color","white")
}

function loaaNewestSlides(){
    if($(window).width() > 930 ){
       return 3;
   }else if($(window).width() < 500){
    return 1;
   }else {return 2;}
}

function loadNewest(){
    
    $(".newsCnt").empty();
    $.getJSON('./games.json')
    .done(function(data){
        $.each(data, function(index){
            let dateArr = data[index].released.split('-');                  //tworzymy tablicę ze stringa przechowyjącego date
            let releaseDate = new Date(dateArr[0],--dateArr[1],dateArr[2]); //tworzymy obiekt Date(), który przechowuje datę premiery
            let now = new Date();                                           //tworzymy obiekt Date(), który przechowuje obecną datę 
            if(((now-releaseDate)/(1000*60*60*24)) < 120) {                 //w sekcji nowości będziemy pokazywać gry nie starsze niż 120 dni
                if($(".newsItem").length == 0 || $(".newsItem").length % loaaNewestSlides() == 0){
                    var newsSlide = $("<div></div>");
                    newsSlide.addClass("newsSlide");
                    $(".newsCnt").append(newsSlide);
                    var newsSlideIndex = Math.floor($(".newsItem").length/loaaNewestSlides());
                    newsSlide.attr("slide-index",newsSlideIndex);    
                }
                var newsSlideIndex = Math.floor($(".newsItem").length/loaaNewestSlides());
                
                var newsItem = $("<div></div>");
                newsItem.addClass("newsItem");
    
                var newsImgCnt = $("<figure></figure>");
                newsImgCnt.addClass("newsImgCnt");
                newsItem.append(newsImgCnt);
    
                var newsItemImg = $("<img></img>");
                newsItemImg.addClass("newsItemImg");
                newsItemImg.attr("src", data[index].background_image);
                newsImgCnt.append(newsItemImg);
               
                var newsItemDesc = $("<div></div>");
                newsItemDesc.addClass("newsItemDesc");
                newsItem.append(newsItemDesc);

                var newsItemName = $("<div></div>");
                newsItemName.addClass("newsItemName");
                newsItemName.text(data[index].name);
                newsItemDesc.append(newsItemName);

                var newsItemProducer = $("<div></div>");
                newsItemProducer.addClass("newsItemProducer");
                newsItemProducer.text(data[index].producer);
                newsItemDesc.append(newsItemProducer);

                var newsItemReleaseDate = $("<div></div>");
                newsItemReleaseDate.addClass("newsItemReleaseDate");
                newsItemReleaseDate.text(data[index].released);
                newsItemDesc.append(newsItemReleaseDate);

                var newsItemPrice = $("<div></div>");
                newsItemPrice.addClass("newsItemPrice");
                newsItemPrice.text(data[index].price+" PLN");
                newsItemDesc.append(newsItemPrice);


                $(`.newsSlide[slide-index=${newsSlideIndex}]`).append(newsItem);

                newsItem.click(function(){
                window.location.href = './gameSite.html'+`#${data[index].id}`})
                
            }                   
        });
    }).fail( function(){
        console.log("fail")
    }).always( function() {
        let newsCntWidth = Math.ceil($(".newsItem").length/loaaNewestSlides())
        $(".newsCnt").css("width",`${newsCntWidth*100}vw`)

    });
}

function checkActualNewsSlide(actualNewsSlide, newsSlidesCounter){
    $(".newsCnt").css("transform",`translateX(${actualNewsSlide*(-100)}vw)`)
    if(actualNewsSlide == 0){
        $(".newsPrevButton").hide();
        $(".newsNextButton").show();
    } else if(actualNewsSlide > 0 && actualNewsSlide < newsSlidesCounter-1){
        $(".newsPrevButton").show();
        $(".newsNextButton").show();
    }   else if(actualNewsSlide == newsSlidesCounter-1) {
        $(".newsNextButton").hide();
        $(".newsPrevButton").show();
    }
   // $(`.promoSlideIndex[data-index=${actualPromoSlide}]`).css("background-color","black");
   // $(`.promoSlideIndex[data-index=${actualPromoSlide}]`).siblings().css("background-color","white")

}


    
$(document).ready(function(){
    
    //MENU SECTION
    $(".categories li:first").click(function(){
        $("#categoriesList").toggle()
    })

    $(".categories li:first").mouseleave(function(){
        $("#categoriesList").hide()
    })


    
    //SEARCHBAR
    $(".searchBar").on('change',function(){ 
        let value = this.value;
        if(value.length >= 2){
            var tableOfResults = $("<ul></ul>")
            tableOfResults.addClass("tableOfResults");
            $(".topNavCnt").append(tableOfResults);
            $.getJSON('./games.json')
            .done(function(data){
                $(".tableOfResults").empty();
                $.each(data, function(index){   
                    let counter = 0; 
                    if(data[index].name.toLowerCase().includes(value.toLowerCase())||data[index].slug.toLowerCase().includes(value.toLowerCase())||data[index].producer.toLowerCase().includes(value.toLowerCase())){
                        renderSearchResult(data[index], value);
                        counter++;
                    }
                })
                $.each(genres, function(index){
                    if(genres[index].toLowerCase().includes(value.toLowerCase())){
                        renderSearchResultGenre(genres[index]);
                        counter++;
                    }
                })
                if(counter == 0){
                    $(".searchBar").val("Try again...");
                }
                $(".tableOfResults").mouseleave(function(){
                    console.log("hello")
                    $(".tableOfResults").remove();
                    $(".searchBar").val(null);
                })
            })
        }
    })
   
    //SLIDER SECTION
    var actualSlide = 0;                        
    checkActualSlider(actualSlide);

    $(".sliderPrevButton").click(function(){
        actualSlide--;
        checkActualSlider(actualSlide);
    })

    $(".sliderNextButton").click(function(){
        actualSlide++;
        checkActualSlider(actualSlide);
                
    })

    $(".slideIndex").click(function(){
        $(this).css("background-color","white");
        $(this).siblings().css("background-color", "");
        actualSlide = $(this).attr("data-index");
        checkActualSlider(actualSlide);
    })

    // DAY OFFER

    dayOffer();
    $(window).resize(function(){
        dayOffer();
     });
    // PROMOTIONS
    

    promotions();
    $(window).resize(function(){
       promotions();
       actualPromoSlide = 0;
       checkActualPromoSlide(actualPromoSlide,$(".promotionSlide").length);
    });

    var actualPromoSlide = 0;
    checkActualPromoSlide(actualPromoSlide,$(".promotionSlide").length);

    $(".promoPrevButton").click(function(){
        actualPromoSlide--;
        checkActualPromoSlide(actualPromoSlide, $(".promotionSlide").length);
    })
    

    $(".promoNextButton").click(function(){
        actualPromoSlide++;
        checkActualPromoSlide(actualPromoSlide,$(".promotionSlide").length);
    })
   

    // NEWEST
    loadNewest();
    $(window).resize(function(){
        loadNewest();
        actualNewsSlide = 0;
        checkActualNewsSlide(actualNewsSlide,$(".newsSlide").length);
     });
    
    
    var actualNewsSlide = 0;
    checkActualNewsSlide(actualNewsSlide, $("newsSlide").length);


    $(".newsNextButton").click(function(){
        actualNewsSlide++;
        checkActualNewsSlide(actualNewsSlide, $(".newsSlide").length);   
    })

    $(".newsPrevButton").click(function(){
        actualNewsSlide--;
        checkActualNewsSlide(actualNewsSlide, $("newsSlide").length);
    }) 
});




