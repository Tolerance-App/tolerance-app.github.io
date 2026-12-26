/* lab/looks.js: the looks of the lab panel. A look is a named set of settings; every option and its default is listed in
   lab/panel.js, section 2. A look only states what differs from those defaults.
   LabPanel.release says who gets which look. To try another one on a device: LabPanel.use("<name>") in the console
   (LabPanel.use("old") = the panel before this module, LabPanel.use(null) = back to the release setting). */
(function(){
var LP=window.LabPanel;if(!LP)return;
/* In a lesson, the unit guidebook and the Work it out sheet the numbers are what the questions ask about: shown. (In a
   lesson they fold only as the last step of the fit ladder, when the lab would not fit above Start questions.) */
var READ={lesson:{results:{numbers:"show"}},tools:{results:{numbers:"show"}},guide:{results:{numbers:"show"},lesson:"card"}};
/* the same for split: with every number shown they go two a row (one per line made a lesson's lab a median 42 px taller
   than the old panel, and 15 lessons lost their fit above Start questions) */
var READ2={lesson:{results:{numbers:"show",across:2}},tools:{results:{numbers:"show",across:2}},guide:{results:{numbers:"show",across:2},lesson:"card"}};

/* split (released): a result in words sits right under the picture, then the sliders and pills, then the numbers behind
   the Numbers drop-down. Chosen over three rounds with tools/labtime.py and test readers (REFERENCE.md -> Lab panel):
   round 1 numbers behind a drop-down, round 2 this arrangement, round 3 names at full text colour and 13 px type (both
   are now the defaults in lab/panel.js, so every look shares them). */
LP.define("split",{results:{place:"split"},ctx:READ2});
/* fold (round 2 runner-up, kept to compare on a phone): every result in one block under the controls */
LP.define("fold",{ctx:READ});
/* open: nothing behind a drop-down. Not offered; tools/labtime.py selftest measures it against fold. */
LP.define("open",{results:{numbers:"show"},ctx:READ});

LP.release={look:"split",who:"beta"};
/* extra looks the owner switch offers next to Old and New (Settings > Developer > Lab panel, v403.js) */
LP.offer=[["fold","Results together"]];
})();
