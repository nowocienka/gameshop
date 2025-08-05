const genres =["racing","shooter","adventure","action","rpg","puzzle"]

function renderPromotionPrice(element){

    var descriptionPriceCnt = $("<div></div>");
    descriptionPriceCnt.addClass("descriptionPriceCnt");

    var descriptionRegularPrice = $("<div></div>");
    descriptionRegularPrice.addClass("descriptionRegularPrice");
    descriptionRegularPrice.text(element.price);
    descriptionPriceCnt.append(descriptionRegularPrice);

    var descriptionPromotionPrice = $("<div></div>");
    descriptionPromotionPrice.addClass("descriptionPromotionPrice");
    descriptionPromotionPrice.text(Math.round(element.price*((100-element.discount)/100)));
    var smallPln = $("<span></span>");
    smallPln.addClass("smallPln")
    smallPln.text("PLN");
    descriptionPromotionPrice.append(smallPln);
    descriptionPriceCnt.append(descriptionPromotionPrice);

    var descriptionDiscount = $("<div></div>");
    descriptionDiscount.addClass("descriptionDiscount");
    descriptionDiscount.text(element.discount + "%");
    descriptionPriceCnt.append(descriptionDiscount);

    return descriptionPriceCnt;
}

function renderRegularPrice(element){
    
    var descriptionPriceCnt = $("<div></div>");
    descriptionPriceCnt.addClass("descriptionPriceCnt");

    var descriptionPrice = $("<div></div>");
    descriptionPrice.addClass("descriptionPromotionPrice");
    descriptionPrice.text(element.price);
    var smallPln = $("<span></span>");
    smallPln.addClass("smallPln")
    smallPln.text("PLN");
    descriptionPrice.append(smallPln);
    descriptionPriceCnt.append(descriptionPrice);

    return descriptionPriceCnt;
}


function renderGame(id){

    $.getJSON('./games.json')
    .done(function(data){
        $.each(data, function(index){
            if(data[index].id == id){
                
                var element = data[index];

                var backgroundUrl = "url("+element.background_image+")";

                $(".gameCnt").css("background-image", backgroundUrl)

                var gameSection = $("<section></section>");
                gameSection.addClass("gameSection");
                $(".gameCnt").append(gameSection);

                var gameSectionHeader = $("<div></dv>");
                gameSectionHeader.addClass("gameSectionHeader");
                gameSection.append(gameSectionHeader);

                var gameHeaderDescription = $("<div></div>");
                gameHeaderDescription.addClass("gameHeaderDescription");
                gameSectionHeader.append(gameHeaderDescription);

                var descriptionTitle = $("<div></div>");
                descriptionTitle.addClass("descriptionTitle");
                descriptionTitle.text(element.name);
                gameHeaderDescription.append(descriptionTitle);

                var descriptionProducer = $("<div></div>");
                descriptionProducer.addClass("descriptionProducer");
                descriptionProducer.text(element.producer);
                gameHeaderDescription.append(descriptionProducer);

                var descriptionReleased = $("<div></div>");
                descriptionReleased.addClass("descriptionReleased");
                descriptionReleased.text(element.released);
                gameHeaderDescription.append(descriptionReleased);

                var descriptionGenres = $("<div></div>");
                descriptionGenres.addClass("descriptionGenres");
                gameHeaderDescription.append(descriptionGenres);

                $.each(element.genres, function(index){
                    var gameItemGenre = $("<div></div>");
                    switch(element.genres[index].id){
                        case 1:
                        gameItemGenre.addClass("genreRacing");
                    break;
                        case 2:
                        gameItemGenre.addClass("genreShooter");
                    break;
                        case 3:
                        gameItemGenre.addClass("genreAdventure");
                    break;
                        case 4:
                        gameItemGenre.addClass("genreAction");
                    break;
                        case 5:
                        gameItemGenre.addClass("genreRPG");
                    break;
                        case 7:
                        gameItemGenre.addClass("genrePuzzle");
                    break;
                        case 83:
                        gameItemGenre.addClass("genrePlatformer");
                    break;
                        case 51:
                        gameItemGenre.addClass("genreIndie");
                    break;
                        case 59:
                        gameItemGenre.addClass("genreMM");
                    break;         
                    }
                    gameItemGenre.text(element.genres[index].name);
                    descriptionGenres.append(gameItemGenre);
                })

                var descriptionPriceRating = $("<div></div>");
                descriptionPriceRating.addClass("descriptionPriceRating");
                gameHeaderDescription.append(descriptionPriceRating);

                var descriptionPrice = $("<div></div>");
                descriptionPrice.addClass("descriptionPrice");
                descriptionPriceRating.append(descriptionPrice);

                if(element.promotion == true){
                    descriptionPrice.append(renderPromotionPrice(element));
                }else{
                    descriptionPrice.append(renderRegularPrice(element));
                }

                var descriptionRating = $("<div></div>");
                descriptionRating.addClass("descriptionRating");

                if(element.rating){
                    descriptionRating.text(element.rating.toFixed(1));
                    if(element.rating > 4.2){
                        descriptionRating.addClass("highDescRating");
                    }else if(element.rating >= 3.2 && element.rating <= 4.2){
                        descriptionRating.addClass("mediumDescRating");
                    }else if(element.rating < 3.2){
                        descriptionRating.addClass("lowDescRating");
                    }
                }else {
                    descriptionRating.text("TOO FEW RATINGS");
                    descriptionRating.addClass("noRating");
                }

                descriptionPriceRating.append(descriptionRating);

                var gameHeaderCover = $("<div></div>")
                gameHeaderCover.addClass("gameHeaderCover");
                gameSectionHeader.append(gameHeaderCover);

                var figureCover = $("<figure></figure>")
                gameHeaderCover.append(figureCover);

                var descriptionCover = $("<img></img>");
                descriptionCover.addClass("descriptionCover");
                descriptionCover.attr("src", element.cover_image );
                figureCover.append(descriptionCover);

                var gameSectionBody = $("<div></div>");
                gameSectionBody.addClass("gameSectionBody")
                gameSection.append(gameSectionBody);

                var gameBodyText = $("<div></div>");
                gameBodyText.addClass("gameBodyText")
                gameSectionBody.append(gameBodyText)

                $.each(element.description, function(index){
                    var p =$("<p></p>");
                    p.text(element.description[index].text);
                    gameBodyText.append(p);
                })

                var gameBodyPictures = $("<div></div>");
                gameBodyPictures.addClass("gameBodyPictures")
                gameSectionBody.append(gameBodyPictures);

               

                $.each(element.short_screenshots, function(index){
                    var gameScreenCnt = $("<div></div");
                    gameScreenCnt.attr("data-index", index)
                    gameScreenCnt.addClass("gameScreenCnt");
                    gameBodyPictures.append(gameScreenCnt);
                    
                    var gameScreenCloseIcon = $("<i></i>");
                    gameScreenCloseIcon.addClass("fa-solid fa-xmark");

                    var gameScreenCloseBtn = $("<div></div>");
                    gameScreenCloseBtn.addClass("gameScreenCloseBtn");
                    gameScreenCloseBtn.append(gameScreenCloseIcon);

                    gameScreenCnt.append(gameScreenCloseBtn);
            

                    var gameScreen = $("<img></img>");
                    gameScreen.addClass("gameScreen");
                    gameScreen.attr("src", element.short_screenshots[index].image);
                    gameScreen.click(function(){
                        $(".screenShootCnt").toggle();
                        $(".gameScreenCloseBtn").show();
                    })
                    gameScreenCnt.append(gameScreen);

                    gameScreen.click(function(){
                        gameScreen.addClass("gameScreenFullSize");
                        gameScreenCnt.addClass("gameScreenCntFullSize");
                        gameBodyPictures.addClass("gameBodyPicturesFullSize");
                        gameScreen.parent().siblings().hide();
                    })

                    gameScreenCloseBtn.click(function(){
                        gameScreen.removeClass("gameScreenFullSize");
                        gameScreenCnt.removeClass("gameScreenCntFullSize");
                        gameBodyPictures.removeClass("gameBodyPicturesFullSize");
                        gameScreenCloseBtn.parent().siblings().show();
                        $(".gameScreenCloseBtn").hide();
                    })
                })

                var short_screenshotsCounter = 0;
                
                var nextScButton = $("<div></div>");
                nextScButton.addClass("nextScButton");
                var nextIcon = $("<i></i>");
                nextIcon.addClass("fa-solid fa-chevron-right");
                nextScButton.append(nextIcon);
                gameBodyPictures.append(nextScButton);


                var prevScButton = $("<div></div>");
                prevScButton.addClass("prevScButton");
                var prevIcon = $("<i></i>");
                prevIcon = $("<i></i>");
                prevIcon.addClass("fa-solid fa-chevron-left");
                prevScButton.append(prevIcon);
                gameBodyPictures.append(prevScButton);

                nextScButton.click(function(){
                    short_screenshotsCounter++;
                    prevScButton.show();
                    if(short_screenshotsCounter  >= element.short_screenshots.length - 3){
                        nextScButton.hide();
                    }else{
                        nextScButton.show();
                    }
                    $(".gameScreenCnt").css("transform",`translateX(${short_screenshotsCounter*(-116)}%)`);
                })

                prevScButton.click(function(){
                    short_screenshotsCounter--;
                    if(short_screenshotsCounter == 0){
                        prevScButton.hide();
                    }else{
                        prevScButton.show();
                    }
                    $(".gameScreenCnt").css("transform",`translateX(${short_screenshotsCounter*(-116)}%)`);
                })
        }
        })
    })
    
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
                    let counter = 0;
                    $(".tableOfResults").empty();
                    $.each(data, function(index){    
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

        window.onhashchange = function() {
            var genre = window.location.hash.slice(1);
                $(".newsItem").remove();
                renderGame(genre);
        }
    
        
        var genre = window.location.hash.slice(1);
        renderGame(genre);





})