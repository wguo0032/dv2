
// GRAPH 1 — GLOBAL INTERNET MAP

var vg_1 = "spec/Australia_in_the_Global_Internet_Landscape_map.json";

vegaEmbed("#vis-global-map", vg_1)
  .then(function(result) {
    console.log("Graph loaded successfully");
  })
  .catch(console.error);

// GRAPH 2 — INTERNET ACCESS GROWTH OVER TIME

var vg_2 = "spec/Internet_Access_Growth_Over_Time.json";

vegaEmbed("#vis-access-growth", vg_2)
    .then(function(result) {
        console.log("Graph 2 loaded successfully");
    })
    .catch(console.error); 

var vg_3 = "spec/Australias_Internet_Speed_Ranking.json";

vegaEmbed("#vis-speed-ranking", vg_3)
    .then(function(result) {
        console.log("Graph 3 loaded successfully");
    })
    .catch(console.error);

var vg_4 = "spec/Cost_vs_Speed_Quadrant.json";

vegaEmbed("#cost-vs-speed", vg_4)
  .then(function(result) {
    console.log("Graph 4 loaded successfully");
  })
  .catch(console.error);

// GRAPH 5 — WEALTH VS CONNECTIVITY

var vg_5 = "spec/Wealth_and_Internet_Connectivity.json";

vegaEmbed("#vis-wealth-connectivity", vg_5)
    .then(function(result) {
        console.log("Graph 5 loaded successfully");
    })
    .catch(console.error);

var vg_6 = "spec/Population_and_Connectivity.json";

vegaEmbed("#vis-population-connectivity", vg_6)
    .then(function(result) {
        console.log("Graph 6 loaded successfully");
    })
    .catch(console.error);
// GRAPH 7 — AGE AND DIGITAL PARTICIPATION

var vg_7 = "spec/Age_and_Digital_Participation.json";

vegaEmbed("#vis-age-participation", vg_7)
    .then(function(result) {
        console.log("Graph 7 loaded successfully");
    })
    .catch(console.error);
// GRAPH 8 — AUSTRALIA VS ASIA-PACIFIC

var vg_8 = "spec/Australia_Compared_to_the_Asia_Pacific.json";

vegaEmbed("#vis-asia-pacific", vg_8)
    .then(function(result) {
        console.log("Graph 8 loaded successfully");
    })
    .catch(console.error);


// GRAPH 9 — DIGITAL READINESS HEATMAP

var vg_9 = "spec/Digital_Readiness_Heatmap.json";

vegaEmbed("#vis-digital-readiness", vg_9)
    .then(function(result) {
        console.log("Graph 9 loaded successfully");
    })
    .catch(console.error);


// GRAPH 10 — AUSTRALIA'S HIDDEN DIGITAL DIVIDE

var vg_10 = "spec/Australias_Hidden_Digital_Divide.json";

vegaEmbed("#vis-hidden-divide", vg_10)
    .then(function(result) {
        console.log("Graph 10 loaded successfully");
    })
    .catch(console.error);


// GRAPH 11 — GLOBAL DIGITAL READINESS PROFILES

var vg_11 = "spec/Global_Digital_Readiness_Profiles.json";

vegaEmbed("#vis-global-readiness", vg_11)
    .then(function(result) {
        console.log("Graph 11 loaded successfully");
    })
    .catch(console.error);




