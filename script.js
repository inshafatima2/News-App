const news_info=document.getElementById("news-info")
news_info.classList.add("latestnews-container")
const end=document.getElementById("end");
const page_heading=document.getElementById("page_heading")
const loader=document.getElementById("loading");
const search_heading =document.getElementById("search_heading")

let endCont=document.getElementById("end")
endCont.innerHTML="You’ve reached the end of the news 📰"
endCont.classList.add("endofnews")

let categorynames = document.querySelectorAll("#category li");


let resultsbox=document.querySelector(".resultsbox");
let search=document.getElementById("search")

search.addEventListener("keydown",function(event){
    if(event.key==="Enter"){
        const topic=search.value.toLowerCase();
        console.log(topic)
        searchNews(topic);

    }
    
})

async function searchNews(topic){
    document.getElementById("home-news").classList.remove("active");
    loader.style.display = "flex";
    
    try{
        news_info.textContent="";
        const response=await fetch(`https://newsapi.org/v2/everything?q=${topic}&apiKey=${my_api_key}`)
        const dataTech =await response.json()
        if(dataTech.articles.length===0){
            search_heading.textContent="no news found";
            return;
        }
        else{
            search_heading.innerHTML=`Showing results for ${topic.toUpperCase()}`
            for (let i=0;i< dataTech.articles.length;i++){
                createandAppendnews(dataTech.articles[i])
            } search.value=" ";
        }
       
    }
    catch(error){
        console.log("error");
    
    }
    loader.style.display = "none";
}

function createandAppendnews(news){
            let container_news_latest=document.createElement("div");
            container_news_latest.classList.add("news1");

            let image_headline=document.createElement("img");
            if (news.urlToImage){  
                image_headline.src=news.urlToImage; 
            }
            else{ 
                image_headline.src = "images/no_image.jpeg";
            }
            image_headline.classList.add("image-headline-design")
            container_news_latest.appendChild(image_headline)
        
            let heading = document.createElement("h1")
            heading.textContent=news.title;
            heading.classList.add("headline");
            container_news_latest.appendChild(heading)

            let description=document.createElement("p");
            description.textContent=news.content;
            description.classList.add("description-para");
            container_news_latest.appendChild(description)

            let dateContainer=document.createElement("div");
            dateContainer.classList.add("date-container")
            let date=document.createElement("p");
            let time=timeago()
            function timeago(){
                let now=new Date();
                const publish_date=new Date(news.publishedAt)

                const diff=Math.floor((now-publish_date)/1000);

                const minutes=Math.floor(diff/60);
                const hours=Math.floor(diff/3600);
                const days=Math.floor(diff/86400);

                if(diff<60){
                    date.textContent=`just now`
                }
                else if(minutes<60){
                    date.textContent=`${minutes} min ago`
                }
                else if(hours<24){
                    return hours===1?date.textContent=`1 hour ago` :date.textContent=`${hours} hour ago`
                }
                else{
                     return days===1?date.textContent=`${days} day ago`:date.textContent=`${days} days ago`
                }
                console.log(diff)
            }
            dateContainer.appendChild(date)
        
            let link=document.createElement("a");
            link.classList.add("date-container")
            link.href=news.url;
            link.textContent="Read Full Article";
            dateContainer.appendChild(link)
            container_news_latest.appendChild(dateContainer)
            news_info.appendChild(container_news_latest);

}

categorynames.forEach(function(category){
    category.addEventListener("click",function(){
        categorynames.forEach(c=>c.classList.remove("active"))
        category.classList.add("active");
        show(category.textContent)
        
    });
});

async function show(category){
    document.getElementById("home-news").classList.remove("active");
    loader.style.display = "flex";
    try{
        news_info.textContent="";
        const response=await fetch(`https://newsapi.org/v2/top-headlines?category=${category.toLowerCase()}&country=us&apiKey=${my_api_key}`)
        const dataTech =await response.json()
        for (let i=0;i< dataTech.articles.length;i++){
            createandAppendnews(dataTech.articles[i])
        }
        news_info.appendChild(endCont)
    }
    catch(error){
        console.log("error");
        
    }
    loader.style.display = "none";
}

async function fetchHome(){ 
    document.getElementById("search").classList.remove("active");
    document.getElementById("home-news").classList.add("active")
    loader.style.display = "flex";
    page_heading.innerHTML="Latest News"
    try{
        news_info.textContent="";
        const response=await fetch(`https://newsapi.org/v2/top-headlines?country=us&pageSize=50&apiKey=${my_api_key}`);
        const data=await response.json();
       
        for (let i=0;i< data.articles.length;i++){
            createandAppendnews(data.articles[i])
        }  
    
    }
    catch(error){
            console.log("error");
    }
    loader.style.display = "none";
};




let btn=document.getElementById("themeIcon");
let darkmode=localStorage.getItem('darkmode');

const enableDarkMode=()=>{
    document.body.classList.add("darkmode");
    localStorage.setItem('darkmode','active')
}
const enableLightMode=()=>{
    document.body.classList.remove("darkmode");
    localStorage.removeItem('darkmode')
}

if(darkmode==="active")enableDarkMode();

btn.addEventListener("click",()=>{
    darkmode=localStorage.getItem('darkmode')
    darkmode !== "active" ? enableDarkMode():enableLightMode();
   
});



window.onload=function(){
    loader.style.display = "none";
    fetchHome();
}

