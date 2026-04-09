const container=document.getElementById("scroll")
const sections=document.querySelectorAll(".section")
const navLinks=document.querySelectorAll(".nav a")

navLinks.forEach(link=>{
link.addEventListener("click",e=>{
e.preventDefault()

const target=document.querySelector(link.getAttribute("href"))

container.scrollTo({
top:target.offsetTop,
behavior:"smooth"
})
})
})

container.addEventListener("scroll",()=>{

let current=""

sections.forEach(section=>{

const sectionTop = section.offsetTop
const sectionHeight = section.offsetHeight

if(container.scrollTop >= sectionTop - 200 &&
container.scrollTop < sectionTop + sectionHeight - 200){

current = section.getAttribute("id")

}

})

navLinks.forEach(a=>{
a.classList.remove("active")
if(a.getAttribute("href")==="#"+current){
a.classList.add("active")
}
})

})
const observer=new IntersectionObserver(entries=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
entry.target.classList.add("show")
}
})
})

document.querySelectorAll(".section").forEach(el=>{
observer.observe(el)
})

/* cursor light */

const light=document.querySelector(".cursor-light")

document.addEventListener("mousemove",e=>{
light.style.left=e.clientX+"px"
light.style.top=e.clientY+"px"
})


const text = "Salom meni ismim Tolibjon dasturlashni organyaoman yani full stack uchun.Unversitetga kirishni hali ham oylayapman hali nima bolishiniham bilmayman.Lekin frontend da koplab loyihalar qilyabman backend ni esa organyapman niyatim ishlash ozimni yahshilash."

let index = 0

function typeAbout(){

if(index < text.length){

document.getElementById("typing-about").textContent += text.charAt(index)

index++

setTimeout(typeAbout,35)

}

}

typeAbout()