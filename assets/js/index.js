// ^ Write your JavaScript code here
var themeToggle = document.getElementById("theme-toggle-button");
var header = document.getElementById("header");
var settingsToggle = document.getElementById("settings-toggle");
var settingsSidebar = document.getElementById("settings-sidebar");
var closeSettings = document.getElementById("close-settings");
var TajawalBtn = document.getElementById("Tajawal-btn");

changeFont(TajawalBtn);

themeToggle.addEventListener("click", function () {
  header.classList.toggle("dark:bg-slate-950/95");
  header.classList.toggle("dark:border-slate-800");
  header.classList.toggle("backdrop-blur-md");
  header.classList.toggle("dark:shadow-none");
  header.classList.toggle("bg-white/95");
});
settingsToggle.addEventListener("click", function () {
  settingsSidebar.classList.toggle("translate-x-full");
  populateColor();
});

closeSettings.addEventListener("click", function () {
  settingsSidebar.classList.add("translate-x-full");
});

function changeFont(btn) {
  document.body.style.fontFamily = btn.dataset.font + ", sans-serif";
  var icon = document.querySelector("#" + btn.id + " i");
  var div = document.querySelector("#" + btn.id + " div");
  div.classList.remove("opacity-0");
  btn.classList.add("active-font-btn");
}

function themeColor(btn) {
  var primaryColor = btn.dataset.primary;
  var secondaryColor = btn.dataset.secondary;
  console.log(primaryColor);
  console.log(secondaryColor);
}

var themeDiv = document.getElementById("theme-colors-grid");
var title = document.getElementById("hero-title");
var spanTitle = document.getElementById("span-title");
var topIcon = document.getElementById("top-icon");
var exploreWork = document.getElementById("explore-work");
var frontIcon = document.getElementById("front-icon");
var expSpan = document.getElementById("exp-span");
var divMore = document.getElementById("div-more");
var profileOne = document.getElementById("profile-one");
var profileTwo = document.getElementById("profile-two");
var floatCode = document.getElementById("float-code");
var faSliders = document.getElementById("fa-sliders");
var homeLink = document.getElementById("home-link");
var who = document.getElementById("who");
var spnName = document.getElementById("spn-name");
var currentThemeColor = "rgb(118, 97, 243)";
var digital = document.getElementById("digital");
var computerIcon = document.getElementById("computer-icon");
var projectsIcon = document.getElementById("projects-icon");
var clientIcon = document.getElementById("client-icon");
var rocketIcon = document.getElementById("rocket-icon");

var projects = document.getElementById("projects");
var years = document.getElementById("years");
var number = document.getElementById("number");

var spnOne = document.getElementById("spn-one");
var spnTwo = document.getElementById("spn-two");
var underlineDiv = document.getElementById("underline-div");
var reactProgress = document.getElementById("react-progress");
var reactIcon = document.getElementById("react-icon");

var nextProgress = document.getElementById("next-progress");
var nextIcon = document.getElementById("next-icon");

var typeScriptIcon = document.getElementById("typeScript-icon");
var typeScriptProgress = document.getElementById("typeScript-progress");

var tailwindIcon = document.getElementById("tailwind-icon");
var tailwindProgress = document.getElementById("tailwind-progress");

var nodeIcon = document.getElementById("node-icon");
var nodeProgress = document.getElementById("node-progress");

var figmaIcon = document.getElementById("figma-icon");
var figmaProgress = document.getElementById("figma-progress");

var spnThree = document.getElementById("spn-three");
var spnFour = document.getElementById("spn-four");
var underlineTwo = document.getElementById("underline-two");
var allBtn = document.getElementById("allBtn");
var nextProject = document.getElementById("next-project");

var spnFive = document.getElementById("spn-five");
var spnSix = document.getElementById("spn-six");
var underlineThree = document.getElementById("underline-three");

var spnSeven = document.getElementById("spn-seven");
var iconOne = document.getElementById("icon-one");

var spnEight = document.getElementById("spn-eight");
var iconTwo = document.getElementById("icon-two");

var spnNine = document.getElementById("spn-nine");
var iconThree = document.getElementById("icon-three");

var spnTen = document.getElementById("spn-ten");
var iconThree = document.getElementById("icon-three");

var divOne = document.getElementById("div-one");
var divTwo = document.getElementById("div-two");
var divThree = document.getElementById("div-three");

var spnEleven = document.getElementById("spn-eleven");
var clients = document.getElementById("clients");
var underlineFour = document.getElementById("underline-four");
var sliderImgs = document.querySelectorAll("#testimonials-carousel img");
var boxOne = document.getElementById("box-one");
var contactMe = document.getElementById("contact-me");
var statics = document.querySelectorAll("#statistics-section .statics");
var txt = document.querySelectorAll("#statistics-section .txt");

var spnTwelve = document.getElementById("spn-twelve");
var spnThrteen = document.getElementById("spn-thrteen");
var underlineFive = document.getElementById("underline-five");



var contactIcon = document.querySelectorAll("#contact .contact-icon");
var boxTwo = document.getElementById("box-two");

var contactDiv = document.getElementById("contact");
var links = document.querySelectorAll(".social-link");
var sendBtn = document.getElementById("send-btn");
var footerIcon= document.getElementById("footer-icon");
var download= document.getElementById("download");
var downlloadIcon = document.getElementById("download-icon");
var arrow = document.getElementById("arrow");
themeDiv.addEventListener("click", function (e) {
  var btn = e.target.closest(".theme-btn");
  var themeColor = btn.dataset.primary;
  var themeColorSecondary = btn.dataset.secondary;

  btn.style.border = `2px solid ${themeColorSecondary}`;

  spanTitle.classList.remove("from-primary");
  spanTitle.classList.remove("via-secondary");
  spanTitle.classList.remove("text-transparent");
  title.style.color = themeColor;
  currentThemeColor = themeColor;
  topIcon.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  frontIcon.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  exploreWork.classList.remove("bg-gradient-to-l");
  exploreWork.classList.remove("from-primary");
  exploreWork.classList.remove("to-secondary");
  exploreWork.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  expSpan.style.color = themeColor;
  divMore.style.background = themeColor;

  profileOne.classList.remove("from-primary");
  profileOne.classList.remove("via-secondary");

  profileTwo.classList.remove("from-primary");
  profileTwo.classList.remove("via-secondary");

  profileOne.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  profileTwo.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  floatCode.style.color = themeColor;
  faSliders.style.color = themeColor;
  homeLink.style.color = themeColor;
  var fontBtn = document.querySelector(".active-font-btn");
  fontBtn.style.border = `2px solid ${currentThemeColor}`;
  digital.classList.remove("text-primar");
  who.classList.remove("text-primar");
  spnName.classList.remove("text-primar");
  who.style.color = themeColor;
  spnName.style.color = themeColor;
  digital.style.color = themeColor;

  computerIcon.style.color = themeColor;
  projectsIcon.style.color = themeColorSecondary;
  clientIcon.style.color = themeColorSecondary;

  rocketIcon.style.color = themeColor;

  projects.style.color = themeColor;
  years.style.color = themeColor;
  number.style.color = themeColor;
  spnOne.style.color = themeColor;
  spnTwo.style.color = themeColor;

  underlineDiv.style.background = themeColor;

  reactProgress.style.background = themeColor;
  reactIcon.style.color = themeColor;

  nextProgress.style.background = themeColor;
  nextIcon.style.color = themeColor;

  typeScriptProgress.style.background = themeColor;
  typeScriptIcon.style.color = themeColor;

  tailwindProgress.style.background = themeColor;
  tailwindIcon.style.color = themeColor;

  nodeProgress.style.background = themeColor;
  nodeIcon.style.color = themeColor;

  figmaProgress.style.background = themeColor;
  figmaIcon.style.color = themeColor;

  spnThree.style.color = themeColor;
  spnFour.style.color = themeColor;
  underlineTwo.style.background = themeColor;
  allBtn.style.background = themeColor;
  allBtn.style.color = "white";
  nextProject.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;

  spnFive.style.color = themeColor;
  spnSix.style.color = themeColor;
  underlineThree.style.background = themeColor;

  spnSeven.style.color = themeColor;
  iconOne.style.color = themeColor;

  spnEight.style.color = themeColor;
  iconTwo.style.color = themeColor;

  spnNine.style.color = themeColor;
  iconThree.style.color = themeColor;

  spnTen.style.color = themeColor;
  iconThree.style.color = themeColor;

  divOne.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  divTwo.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
  divThree.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;

  spnEleven.style.color = themeColor;
  clients.style.color = themeColor;
  underlineFour.style.background = themeColor;

  for (let k = 0; k < sliderImgs.length; k++) {
    sliderImgs[k].style.border = `2px solid ${themeColor}`;
  }

  boxOne.classList.remove("bg-linear-to-r");
  boxOne.classList.remove("from-primary");
  boxOne.classList.remove("via-secondary");
  boxOne.style.border = `4px solid ${themeColor}`;
  contactMe.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;

  for (let j = 0; j < statics.length; j++) {
    statics[
      j
    ].style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
    txt[j].style.color = themeColor;
  }

  spnTwelve.style.color = themeColor;
  spnThrteen.style.color = themeColor;
  underlineFive.style.background = themeColor;

  

  for (let m = 0; m < contactIcon.length; m++) {
    contactIcon[
      m
    ].style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
    
  }

  boxTwo.classList.remove("bg-linear-to-r");
  boxTwo.classList.remove("from-primary");
  boxTwo.classList.remove("via-secondary");
  boxTwo.style.border = `4px solid ${themeColor}`;

  
  for (let n = 0; n < links.length; n++) {
    links[n].addEventListener("mouseenter", function() {
        links[n].style.backgroundColor = currentThemeColor; 
    });

    links[n].addEventListener("mouseleave", function() {
        links[n].style.backgroundColor = "rgb(29, 41, 61)"; 
    });
}

sendBtn.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
footerIcon.style.background = `linear-gradient(to left, ${themeColor}, ${themeColorSecondary})`;
download.style.background = themeColor;
downlloadIcon.style.color=themeColorSecondary;
arrow.style.color = themeColor;
});

var buttons = document.querySelectorAll(".font-btn");
for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function (e) {
    var parent = e.target.parentElement;
    document.body.style.fontFamily = parent.dataset.font + ", sans-serif";
    for (let j = 0; j < buttons.length; j++) {
      var div = buttons[j].querySelector("div");
      if (div) div.classList.add("opacity-0");
      buttons[j].classList.remove("active-font-btn");
      buttons[j].style.border = `1px solid rgb(49, 65, 88)`;
    }
    var div = this.querySelector("div");
    if (div) div.classList.remove("opacity-0");
    this.classList.add("active-font-btn");
  });
}

function populateColor() {
  var cartona = "";
  cartona = `
     <div class="col">
   <button class="theme-btn w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm ring-2 ring-primary ring-offset-2 ring-offset-white dark:ring-offset-slate-900" title="Purple Blue" data-primary="#6366f1" data-secondary="#8b5cf6" style="background: linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246));"></button>
  </div>

  
  <div class="col">
    <button class="theme-btn w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="Pink Orange" data-primary="#ec4899" data-secondary="#f97316" style="background: linear-gradient(135deg, rgb(236, 72, 153), rgb(249, 115, 22));"></button>
  </div>

  
  <div class="col">
   <button class="theme-btn w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="Green Emerald" data-primary="#10b981" data-secondary="#059669" style="background: linear-gradient(135deg, rgb(16, 185, 129), rgb(5, 150, 105));"></button>
  </div>

 
  <div class="col">
   <button class="theme-btn w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="Amber Orange" data-primary="#f59e0b" data-secondary="#ea580c" style="background: linear-gradient(135deg, rgb(245, 158, 11), rgb(234, 88, 12));"></button>
   </div>

  
  <div class="col">
    <button class="theme-btn w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="Blue Cyan" data-primary="#3b82f6" data-secondary="#06b6d4" style="background: linear-gradient(135deg, rgb(59, 130, 246), rgb(6, 182, 212));"></button>
  </div>

  
  <div class="col">
    <button class="theme-btn w-12 h-12 rounded-full cursor-pointer transition-transform hover:scale-110 border-2 border-slate-200 dark:border-slate-700 hover:border-primary shadow-sm" title="Red Rose" data-primary="#ef4444" data-secondary="#f43f5e" style="background: linear-gradient(135deg, rgb(239, 68, 68), rgb(244, 63, 94));"></button>
  </div>`;
  document.getElementById("theme-colors-grid").innerHTML = cartona;
}
