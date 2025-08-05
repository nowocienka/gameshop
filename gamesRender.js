const genres =["racing","shooter","adventure","action","rpg","puzzle"]

function renderSearchResult(element){
    var resultRow = $("<li></li>");
    resultRow.addClass("resultRow resultRowGame");
    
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

function renderItem(element){

    var gameItem = $("<div></div>");
    gameItem.addClass("gameItem");

    var gameImgCnt = $("<figure></figure>");
    gameImgCnt.addClass("gameImgCnt");
    gameItem.append(gameImgCnt);

    var gameItemImg = $("<img></img>");
    gameItemImg.addClass("gameItemImg");
    gameItemImg.attr("src", element.background_image);
    gameImgCnt.append(gameItemImg);

    var gameItemDesc = $("<div></div>");
    gameItemDesc.addClass("gameItemDesc");
    gameItem.append(gameItemDesc);

    var gameItemName = $("<div></div>");
    gameItemName.addClass("gameItemName");
    gameItemName.text(element.name);
    gameItemDesc.append(gameItemName);

    var gameItemProducer = $("<div></div>");
    gameItemProducer.addClass("gameItemProducer");
    gameItemProducer.text("Released by " + element.producer);
    gameItemDesc.append(gameItemProducer);

    var gameItemReleased = $("<div></div>");
    gameItemReleased.addClass("gameItemReleaseDate");
    gameItemReleased.text(element.released);
    gameItemDesc.append(gameItemReleased);

    var gameItemGenres = $("<div></div>");
    gameItemGenres.addClass("gameItemGenres");
    gameItemDesc.append(gameItemGenres);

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
        gameItemGenres.append(gameItemGenre);
    })

    var priceRatingRow = $("<div></div>");
    priceRatingRow.addClass("priceRatingRow");
    gameItemDesc.append(priceRatingRow);

    var price = $("<div></div>");
    price.addClass("gameItemPriceCnt");
    if(element.promotion == true){
        var regularPrice = $("<div></div>");
        regularPrice.addClass("gameItemRegularPrice");
        regularPrice.text(element.price+"PLN");
        price.append(regularPrice);
        var promotionPrice = $("<div></div>");
        promotionPrice.addClass("gameItemPromotionPrice");
        var smallPln = $("<small></small>");
        smallPln.addClass("smallPln");
        smallPln.text("PLN");
        promotionPrice.text(Math.round(element.price*((100-element.discount)/100)));
        promotionPrice.append(smallPln);
        price.append(promotionPrice);
        var discount = $("<div></div>");
        discount.addClass("gameItemDiscount");
        discount.text(element.discount+"%");
        price.append(discount);
    }else {
        var regularPrice = $("<div></div>");
        regularPrice.addClass("gameItemPrice");
        regularPrice.text(element.price);
        var smallPln = $("<small></small>");
        smallPln.addClass("smallPln");
        smallPln.text("PLN");
        regularPrice.append(smallPln);
        price.append(regularPrice); 
        
    }
    priceRatingRow.append(price);

    var rating = $("<div></div>");
    rating.addClass("gameItemRating");
    if(element.rating){
        rating.text(element.rating);
        if(element.rating > 4.2){
            rating.addClass("highRating");
        }else if(element.rating >= 3.2 && element.rating <= 4.2){
            rating.addClass("mediumRating");
        }else if(element.rating < 3.2){
            rating.addClass("lowRating");
        }
    }else {
        rating.text("TOO FEW RATINGS");
        rating.addClass("noRating");
    }
    priceRatingRow.append(rating);

    if(element.day_offer == true){
        var dayOffer = $("<span></span>");
        dayOffer.addClass("promoDayOffer");
        dayOffer.text("DAY OFFER");
        gameItem.append(dayOffer);
    }

    $('.games-row').append(gameItem);

    gameItem.click(function(){
    window.location.href = './gameSite.html'+`#${element.id}`})
}

function renderGamesList(genre){
    $('.games-row').empty();
    $.getJSON('./games.json')
    .done(function(data){
        if(genre == "promotions"){
            $.each(data, function(index){
                if(data[index].promotion == true){
                    renderItem(data[index])
                }
            })
        }else if(genre == "newest"){
            $.each(data, function(index){
                let dateArr = data[index].released.split('-');                  
                let releaseDate = new Date(dateArr[0],--dateArr[1],dateArr[2]); 
                let now = new Date();                                           
            if(((now-releaseDate)/(1000*60*60*24)) < 120) {    
                renderItem(data[index])            
                }
            })
        }else if(genre == "topgames"){
            data.sort(function(a,b){
                return a.rating < b.rating ? 1 : -1;
            })
            $.each(data,function(index){
                    renderItem(data[index]);
            })
        }else if (genre == "bestsellers"){
            data.sort(function(a,b){
                return a.sell_counter < b.sell_counter ? 1 : -1;
            })
            $.each(data,function(index){
                    renderItem(data[index]);
                    console.log(data[index].sell_counter)
            })       
        }else{
            $.each(data, function(index){
                let element = data[index];
                $.each(element.genres,function(index){
                    if(element.genres[index].name.toUpperCase() == genre.toUpperCase()){
                    renderItem(element);
                    }
                })
        }) 
    }
    }).fail( function(){
        console.log("fail")
    }).always( function() {
    });   
}

$(document).ready(function(){

    window.location.hash = window.location.hash;
     //MENU SECTION
     $(".categories li:first").click(function(){
        $("#categoriesList").toggle()
    })

    $(".categories li:first").mouseleave(function(){
        $("#categoriesList").hide()
    })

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
                    let element = data[index];
                    if(data[index].name.toLowerCase().includes(value.toLowerCase())||data[index].slug.toLowerCase().includes(value.toLowerCase())||data[index].producer.toLowerCase().includes(value.toLowerCase())){
                        renderSearchResult(data[index]);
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
            renderGamesList(genre);
    }

    
    let x = typeof(window.location.hash);
    var genre = window.location.hash.slice(1);
    renderGamesList(genre);

    //dayOffer();
    
})


