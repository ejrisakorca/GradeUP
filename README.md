# GradeUP
GradeUP është një platformë për studentë dhe profesorë, të cilën e kemi krijuar si projekt universitar në grup. Ideja e saj është që të gjitha informatat dhe aktivitetet që lidhen me fakultetin të jenë në një vend, në mënyrë që të jetë më e lehtë për t'i gjetur dhe organizuar.

Platforma ka dy pjesë, një për studentët dhe një për profesorët. Studentët mund t'i shohin notat dhe vijueshmërinë, t'i organizojnë detyrat dhe kalendarin, të përdorin Study Timer për të mësuar dhe të ruajnë materialet e tyre. Ndërsa profesorët mund t'i menaxhojnë klasat, studentët, detyrat, notat dhe vijueshmërinë, si dhe të publikojnë njoftime.

Projektin e kemi punuar në dy versione. Versioni i parë është krijuar me HTML, CSS dhe JavaScript, ndërsa versioni i dytë me React. Të dy versionet kanë pothuajse të njëjtën pamje dhe funksione. Të dhënat janë vetëm për demonstrim dhe ruhen në browser, pasi projekti nuk ka lidhje me backend.

Në këtë repository gjendet kodi i të dy versioneve, fotot, ikonat dhe dokumentacioni i projektit. 

## Struktura

### Faqet ne faqen kryesore
```
index.html - Home (navbar, hero, kartat)
about.html - About Us
who-we-are.html - Who We Are
our-mission.html - Our Mission
our-vision.html - Our Vision
why-gradeup.html - Why GradeUP
features.html - Features
contact.html - Contact
login.html - Login (Student / Professor)
```

### Faqet e studentit
```
dashboard.html - Student dashboard
calendar.html - Kalendari i studentit
assignments.html - Detyrat
grades.html - Notat
exams.html - Regjistrimi i provimeve
attendance.html - Vijueshmëria
timer.html - Study Timer
study-materials.html - Materialet e studimit
scholarships.html - Bursat dhe mundësitë për studentë
profile.html - Profili
settings.html - Settings
```

### Faqet e profesorit
```
professor-dashboard.html - Professor dashboard
professor-classes.html - Klasat
professor-students.html - Studentët
professor-assignments.html - Detyrat
professor-grades.html - Notat
professor-attendance.html - Vijueshmëria
professor-calendar.html - Kalendari i profesorit
professor-announcements.html - Njoftimet
professor-profile.html - Profili
professor-settings.html - Settings
```

### CSS
```
css/variables.css - Ngjyrat, fontet, madhësitë (të përbashkëta)
css/base.css - Butona, karta, badge, stile bazë
css/landing.css - Navbar, hero dhe kartat
css/about.css - Faqja About Us
css/who-we-are.css - Faqja Who We Are
css/our-mission.css - Faqja Our Mission
css/our-vision.css - Faqja Our Vision
css/why-gradeup.css - Faqja Why GradeUP
css/contact.css - Faqja Contact dhe forma
css/login.css - Faqja Login dhe zgjedhja e rolit
css/dashboard.css - Sidebar dhe pjesët e përbashkëta të dashboard-it
css/dashboard-home.css - Faqja kryesore e studentit
css/calendar.css - Kalendari i studentit
css/assignments.css - Faqja e detyrave
css/grades.css - Faqja e notave
css/attendance.css - Faqja e vijueshmërisë
css/timer.css - Study Timer
css/study-materials.css - Materialet e studimit
css/scholarships.css - Faqja Scholarships
css/profile.css - Profili i studentit
css/settings.css - Settings i studentit dhe profesorit
css/professor.css - Stilet e faqeve të profesorit
css/professor-announcements.css - Njoftimet e profesorit
```

### JavaScript
```
js/main.js - Hap dhe mbyll menunë në telefon
js/login.js - Zgjedh rolin, kontrollon email-in dhe password-in dhe hap faqen e duhur
js/contact.js - Kontrollon formën e kontaktit dhe tregon mesazhin
js/mission.js - Ndërron pamjen mes GradeUP dhe mënyrës tradicionale
js/vision.js - Shfaq planin sipas vitit të zgjedhur
js/why-gradeup.js - Ndërron përfitimet për studentë, profesorë dhe fakultet
js/dashboard.js - Funksionet e përbashkëta: menuja, mesazhet, datat dhe ruajtja në browser
js/dashboard-home.js - Shfaq detyrat e hapura dhe afatet e ardhshme
js/calendar.js - Shfaq muajin dhe shton ose fshin ngjarje
js/assignments.js - Shton, ndryshon, fshin dhe filtron detyrat
js/grades.js - Shfaq notat dhe llogarit mesataren
js/attendance.js - Shfaq dhe filtron vijueshmërinë
js/timer.js - Koha e mësimit dhe e pushimit
js/study-materials.js - Ngarkon, kërkon, hap dhe fshin materialet
js/scholarships.js - Filtron dhe ruan mundësitë dhe përcjell aplikimet
js/profile.js - Shfaq dhe ruan të dhënat e profilit
js/settings.js - Ruan zgjedhjet, shkarkon dhe rikthen të dhënat
js/professor.js - Logjika e faqeve të profesorit
js/professor-announcements.js - Publikon, ndryshon, fshin dhe kërkon njoftimet
js/professor-settings.js - Settings i profesorit
```

### Folderët tjerë
```
assets/img/ - Fotot
assets/icons/ - Ikonat
docs/ - Udhëzuesi i dizajnit dhe workflow i ekipit
react/ - Versioni i projektit në React
```

## React
Versioni në React është në folderin `react`.

### Fillimi
```
main.jsx - Nis aplikacionin
App.jsx - Rrugët e krejt faqeve
```

### Pages
```
Home.jsx - Home
About.jsx - About Us
WhoWeAre.jsx - Who We Are
OurMission.jsx - Our Mission
OurVision.jsx - Our Vision
WhyGradeUP.jsx - Why GradeUP
Features.jsx - Features
Contact.jsx - Contact
Login.jsx - Login (Student / Professor)
Dashboard.jsx - Student dashboard
Calendar.jsx - Kalendari i studentit
Assignments.jsx - Detyrat
Grades.jsx - Notat
Exams.jsx - Regjistrimi i provimeve
Attendance.jsx - Vijueshmëria
Timer.jsx - Study Timer
StudyMaterials.jsx - Materialet e studimit
Scholarships.jsx - Bursat dhe mundësitë për studentë
Profile.jsx - Profili
Settings.jsx - Settings
ProfessorDashboard.jsx - Professor dashboard
ProfessorClasses.jsx - Klasat
ProfessorStudents.jsx - Studentët
ProfessorAssignments.jsx - Detyrat e profesorit
ProfessorGrades.jsx - Notat e profesorit
ProfessorAttendance.jsx - Vijueshmëria e profesorit
ProfessorCalendar.jsx - Kalendari i profesorit
ProfessorAnnouncements.jsx - Njoftimet
ProfessorProfile.jsx - Profili i profesorit
ProfessorSettings.jsx - Settings i profesorit
```

### Components
```
PublicLayout.jsx - Vendos Header-in dhe Footer-in te faqet publike
Header.jsx - Navbar-i i faqeve publike, me menu për telefon
Footer.jsx - Fundi i faqeve publike
Card.jsx - Kartat te Home dhe Features
AboutLayout.jsx - Pamja e përbashkët e katër faqeve të About
AboutNav.jsx - Linqet mes faqeve të About
BackLink.jsx - Linku për t'u kthyer te About Us
RoleCard.jsx - Zgjedhja Student ose Professor te Login
DashboardLayout.jsx - Pamja e përbashkët e faqeve të studentit dhe profesorit
Sidebar.jsx - Menuja anësore
Topbar.jsx - Pjesa e sipërme me datën, njoftimet dhe profilin
PageHeading.jsx - Titulli dhe përshkrimi në fillim të faqes
StatCard.jsx - Kartat me numra dhe statistika
Panel.jsx - Kutia me titull ku vendoset përmbajtja
Modal.jsx - Dritarja që hapet mbi faqe
Toast.jsx - Mesazhi i shkurtër që zhduket vetë
SearchField.jsx - Fusha e kërkimit
TabButtons.jsx - Butonat për të ndërruar mes pjesëve
EmptyState.jsx - Mesazhi kur nuk ka të dhëna
AssignmentForm.jsx - Forma për shtimin dhe ndryshimin e detyrave
AssignmentDetails.jsx - Detajet e një detyre
GradeCalculator.jsx - Llogarit mesataren e parashikuar
MonthGrid.jsx - Muaji në kalendarin e studentit
EventForm.jsx - Forma për shtimin e ngjarjeve të studentit
ProfessorMonthGrid.jsx - Muaji në kalendarin e profesorit
ProfessorEventForm.jsx - Forma për shtimin e ngjarjeve të profesorit
TimerRing.jsx - Rrethi që tregon kohën te Study Timer
MaterialCard.jsx - Karta e një materiali, me hapje, shkarkim dhe fshirje
UploadForm.jsx - Forma për ngarkimin e materialeve
OpportunityCard.jsx - Karta e një burse ose mundësie
OpportunityDetails.jsx - Detajet e një burse ose mundësie
```

### CSS në React
```
variables.css - Ngjyrat, fontet, madhësitë (të përbashkëta)
base.css - Butona, karta, badge, stile bazë
landing.css - Navbar, hero dhe kartat
about.css - Faqja About Us
who-we-are.css - Faqja Who We Are
our-mission.css - Faqja Our Mission
our-vision.css - Faqja Our Vision
why-gradeup.css - Faqja Why GradeUP
contact.css - Faqja Contact dhe forma
login.css - Faqja Login dhe zgjedhja e rolit
dashboard.css - Sidebar dhe pjesët e përbashkëta të dashboard-it
dashboard-home.css - Faqja kryesore e studentit
calendar.css - Kalendari i studentit
assignments.css - Faqja e detyrave
grades.css - Faqja e notave
attendance.css - Faqja e vijueshmërisë
timer.css - Study Timer
study-materials.css - Materialet e studimit
scholarships.css - Faqja Scholarships
profile.css - Profili i studentit
settings.css - Settings i studentit dhe profesorit
professor.css - Stilet e faqeve të profesorit
professor-announcements.css - Njoftimet e profesorit
```

### Data
```
portals.js - Linqet e menusë dhe të dhënat e studentit dhe profesorit
assignments.js - Detyrat demo të studentit
opportunities.js - Bursat, praktikat dhe mundësitë demo
professor.js - Klasat, studentët, detyrat, notat dhe profili demo i profesorit
```

### Utils
```
dates.js - Shkruan datën në formë të lexueshme
storage.js - Lexon dhe ruan të dhënat në browser
materials.js - Ruan, lexon dhe fshin materialet e studimit
```

### Si niset
```
cd react
npm install
npm run dev
```

Shiko [docs/DESIGN.md](docs/DESIGN.md) dhe [docs/TEAM-WORKFLOW.md](docs/TEAM-WORKFLOW.md).

## Regjistrimi i provimeve (exams.html) 
- Shfaq provimet me lëndën, profesorin dhe datën.
- Kliko "Register Exam" për ta paraqitur; kliko prapë për ta anuluar.
- Paraqitja ruhet në browser me localStorage (pa databazë).