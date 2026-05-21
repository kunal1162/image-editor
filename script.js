let filters ={
    brightness : {
        value : 100,
        min : 0,
        max : 200,
        unit : '%'
    },
    contrast : {
        value : 100,
        min : 0,
        max : 200,
        unit : '%'
    },
    saturation : {
        value : 100,
        min : 0,
        max : 200,
        unit : '%'
    },
    hueRotation : {
        value : 0,
        min : 0,
        max : 360,
        unit : 'deg'
    },
    blur : {
        value : 0,
        min : 0,
        max : 20,
        unit : 'px'
    },
    grayscale : {
        value : 0,
        min : 0,
        max : 100,
        unit : '%'
    },
    sepia : {
        value : 0,
        min : 0,
        max : 100,
        unit : '%'
    },
    opacity : {
        value : 100,
        min : 0,
        max : 100,
        unit : '%'
    },
    invert : {
        value : 0,
        min : 0,
        max : 100,
        unit : '%'
    },
}

const presets = {
    original: {
        brightness: 100,
        contrast: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    drama: {
        brightness: 90,
        contrast: 160,
        saturation: 80,
        hueRotation: 0,
        blur: 0,
        grayscale: 10,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    vintage: {
        brightness: 105,
        contrast: 90,
        saturation: 75,
        hueRotation: 350,
        blur: 0,
        grayscale: 15,
        sepia: 45,
        opacity: 100,
        invert: 0
    },

    oldSchool: {
        brightness: 95,
        contrast: 120,
        saturation: 60,
        hueRotation: 10,
        blur: 0,
        grayscale: 25,
        sepia: 65,
        opacity: 100,
        invert: 0
    },

    cinematic: {
        brightness: 95,
        contrast: 140,
        saturation: 85,
        hueRotation: 340,
        blur: 0,
        grayscale: 5,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    noir: {
        brightness: 90,
        contrast: 170,
        saturation: 0,
        hueRotation: 0,
        blur: 0,
        grayscale: 100,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    faded: {
        brightness: 110,
        contrast: 80,
        saturation: 70,
        hueRotation: 0,
        blur: 1,
        grayscale: 10,
        sepia: 20,
        opacity: 95,
        invert: 0
    },

    coolBlue: {
        brightness: 100,
        contrast: 115,
        saturation: 120,
        hueRotation: 180,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    warmSunset: {
        brightness: 110,
        contrast: 110,
        saturation: 135,
        hueRotation: 330,
        blur: 0,
        grayscale: 0,
        sepia: 20,
        opacity: 100,
        invert: 0
    },

    cyberpunk: {
        brightness: 105,
        contrast: 150,
        saturation: 180,
        hueRotation: 290,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    dreamy: {
        brightness: 115,
        contrast: 85,
        saturation: 120,
        hueRotation: 0,
        blur: 3,
        grayscale: 0,
        sepia: 10,
        opacity: 95,
        invert: 0
    },

    horror: {
        brightness: 70,
        contrast: 160,
        saturation: 50,
        hueRotation: 120,
        blur: 1,
        grayscale: 20,
        sepia: 0,
        opacity: 100,
        invert: 5
    },

    neon: {
        brightness: 115,
        contrast: 180,
        saturation: 200,
        hueRotation: 270,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    },

    washed: {
        brightness: 120,
        contrast: 70,
        saturation: 60,
        hueRotation: 0,
        blur: 0,
        grayscale: 5,
        sepia: 10,
        opacity: 100,
        invert: 0
    },

    coldWinter: {
        brightness: 95,
        contrast: 125,
        saturation: 80,
        hueRotation: 200,
        blur: 0,
        grayscale: 10,
        sepia: 0,
        opacity: 100,
        invert: 0
    }
};

const imageCanvas = document.querySelector("#image-canvas")
const imgInput = document.querySelector('#image-input')
const filterContainer = document.querySelector('.filters')
const canvasCTX = imageCanvas.getContext("2d")
const resetButton = document.querySelector("#reset-btn")
const downloadButton = document.querySelector("#download-btn")
const presetsContainer = document.querySelector(".presets")

let file = null;
let image = null;

function createFilterElement(name , unit , value , min , max) {
    const div = document.createElement("div")
    div.classList.add("filter")
    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.value = value
    input.id = name
    const p = document.createElement('p')
    p.innerText = name
    div.appendChild(p)
    div.appendChild(input)
    
    input.addEventListener("input" , function(event){
        filters[name].value = input.value
        applyFilters()
    })
    return div
}

function createFilters() {
    Object.keys(filters).forEach(filter =>{
    const filterElement = createFilterElement(filter , filters[filter].unit , filters[filter].value , filters[filter].min , filters[filter].max)
    filterContainer.appendChild(filterElement)
    })
}



createFilters()

imgInput.addEventListener("change" , function (event) {
    imageCanvas.style.display = "block"
    const imgPlaceHolder = document.querySelector(".placeholder")
    imgPlaceHolder.style.display = "none"
    file = event.target.files[0]
    const img = new Image()
    img.src = URL.createObjectURL(file)
    img.onload = () => {
        image = img
        imageCanvas.width = img.width
        imageCanvas.height= img.height
        canvasCTX.drawImage(img ,0 ,0)
    }
})

function applyFilters() {
    canvasCTX.clearRect(0 ,0 ,imageCanvas.width , imageCanvas.height)
    canvasCTX.filter = `brightness(${filters.brightness.value}${filters.brightness.unit})`
    + `contrast(${filters.contrast.value}${filters.contrast.unit})`
    + `saturate(${filters.saturation.value}${filters.saturation.unit})`
    + `hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})`
    + `blur(${filters.blur.value}${filters.blur.unit})`
    + `grayscale(${filters.grayscale.value}${filters.grayscale.unit})`
    + `sepia(${filters.sepia.value}${filters.sepia.unit})`
    + `opacity(${filters.opacity.value}${filters.opacity.unit})`
    + `invert(${filters.invert.value}${filters.invert.unit})`.trim()
    canvasCTX.drawImage(image ,0 ,0)
}

resetButton.addEventListener("click" , function(){
    filters ={
    brightness : {
        value : 100,
        min : 0,
        max : 200,
        unit : '%'
    },
    contrast : {
        value : 100,
        min : 0,
        max : 200,
        unit : '%'
    },
    saturation : {
        value : 100,
        min : 0,
        max : 200,
        unit : '%'
    },
    hueRotation : {
        value : 0,
        min : 0,
        max : 360,
        unit : 'deg'
    },
    blur : {
        value : 0,
        min : 0,
        max : 20,
        unit : 'px'
    },
    grayscale : {
        value : 0,
        min : 0,
        max : 100,
        unit : '%'
    },
    sepia : {
        value : 0,
        min : 0,
        max : 100,
        unit : '%'
    },
    opacity : {
        value : 100,
        min : 0,
        max : 100,
        unit : '%'
    },
    invert : {
        value : 0,
        min : 0,
        max : 100,
        unit : '%'
    },
    }
    filterContainer.innerHTML = ""
    applyFilters()
    createFilters()
})

downloadButton.addEventListener("click" , function () {
    const link = document.createElement("a")
    link.download = "edited-img.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})



Object.keys(presets).forEach(presetName =>{
    const presetButton = document.createElement("button")
    presetButton.classList.add("btn")
    presetButton.innerText = presetName
    presetsContainer.appendChild(presetButton)

    presetButton.addEventListener("click" , ()=>{
        const preset = presets[presetName]
        Object.keys(preset).forEach(filter =>{
            filters[filter].value = preset[filter]
        })
        applyFilters()
    })
    
})
