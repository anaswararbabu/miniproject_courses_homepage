"use strict"
const courses=[
    {
    name:'javaScript',
    price:1000,
    rating:4.57,
    isAvailable:false,
    languages:['Malayalam','Tamil'],
    mentor:{name:'anaswara',contact:'123-456-7890'}
    },
    {
    name:'cyber Security',
    price:1500,
    rating:4.8,
    isAvailable:false,
    languages:['Malayalam','Tamil'],
    mentor:{name:'subin',contact:'123-456-7890'}
    },
    {
    name:'nodejs',
    price:1200,
    rating:4.2,
    isAvailable:false,
    languages:['Malayalam','Tamil'],
    mentor:{name:'medhasvi',contact:'123-456-7890'}
    },
    {
    name:'web Designing',
    price:1800,
    rating:4.8,
    isAvailable:false,
    languages:['Malayalam','Tamil'],
    mentor:{name:'sonu',contact:'123-456-7890'}
    },
    {
    name:'100K Challenge',
    price:1100,
    rating:4.9,
    isAvailable:false,
    languages:['Malayalam','Tamil'],
    mentor:{name:'nikhil',contact:'123-456-7890'}
    }
]
const formatName = (name)=>name.charAt(0).toUpperCase()+name.slice(1)

function displayCourses(courses){
    const courseContainer=document.getElementById("course-container")
    courseContainer.innerHTML = ""
    courses.forEach((course)=>{
        const courseUI=`<div class="course-card">
            <h3> ${formatName(course.name)}</h3>
            <p>Price: ${course.price}</p>
            <p>Rating: ${Math.round(course.rating*10)/10}</p>
            <p>Languages: ${course.languages}</p>
            <p>Instructor: ${formatName(course.mentor.name)}</p>
            <p>Contact: ${course.mentor.contact}</p>
        </div>`
        courseContainer.innerHTML += courseUI
    })
        
}

function findTopRatedCourse(courses){
    const top= courses.reduce((topCourse,course)=>{
        return topCourse.rating>course.rating ? topCourse : course;
    })
    return top
}

function displayTopRatedCourse(arr){
    const topRatedCourse=findTopRatedCourse(arr)
     const courseUI=`<div class="course-card">
            <h3> ${formatName(topRatedCourse.name)}</h3>
            <p>Price: ${topRatedCourse.price}</p>
            <p>Rating: ${Math.round(topRatedCourse.rating*10)/10}</p>
            <p>Languages: ${topRatedCourse.languages}</p>
            <p>Instructor: ${formatName(topRatedCourse.mentor.name)}</p>
            <p>Contact: ${topRatedCourse.mentor.contact}</p>
        </div>`
    
    const topCourseContainer = document.getElementById("top-course-container")
    topCourseContainer.innerHTML = courseUI
    
}
const displayCourseCount = (courses) => {
    const countContainer=document.getElementById('course-count')
    countContainer.innerText = `${courses.length} courses`
}
function getSearchResult(courses,query){
    const result = courses.filter((course) => {
        return course.name.includes(query)
    })
    displayCourses(result)
    displayCourseCount(result)
    
}

function initPage(){
    displayCourseCount(courses)
    displayCourses(courses)
    displayTopRatedCourse(courses)
    const searchInput = document.querySelector("#search")
    searchInput.addEventListener("input",(event)=>{
        getSearchResult(courses,event.target.value);
        
    })
}
initPage()






  
























