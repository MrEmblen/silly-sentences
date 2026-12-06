// ===== Teachers: edit these word lists! =====
// Verbs must end in -s (like "sits") so they fit after "The ... [noun]".
var WORDS = {
  adj: ["loud","fluffy","tiny","sleepy","giant","sparkly","grumpy","bouncy","shiny","wobbly",
        "silly","hungry","brave","sticky","fuzzy","clever","jolly","muddy","speedy","ticklish",
        "sneaky","gigantic","dizzy","cheeky","spotty","squishy","friendly","noisy","bumpy","magical"],
  noun: ["kangaroo","dragon","pirate","robot","penguin","teacher","monster","pancake","octopus","wizard",
         "banana","dinosaur","giraffe","snowman","unicorn","puppy","astronaut","pickle","elephant","clown",
         "frog","mermaid","sandwich","ghost","tiger","spider","turtle","queen","cow","alien"],
  verb: ["sits","jumps","dances","sings","hops","spins","giggles","sneezes","wiggles","skips",
         "snores","juggles","twirls","waves","races","tumbles","flies","naps","tiptoes","bounces",
         "swims","claps","whistles","rolls","slides","hides","stomps","yawns","zooms","wobbles"],
  adv:  ["lazily","loudly","quickly","happily","slowly","sleepily","bravely","silently","proudly","clumsily",
         "gently","carefully","wildly","politely","sadly","eagerly","nervously","cheerfully","sneakily","madly",
         "gracefully","busily","boldly","playfully","grumpily","wearily","kindly","noisily","gladly","smoothly"],
  prep: ["on the oval","under the bed","in the swimming pool","behind the tree","next to the moon","over the rainbow",
         "inside a box","beside the lake","on top of a hill","in the playground","under the table","near the volcano",
         "on the school bus","in the garden","across the river","by the front door","in a bubble bath","beneath the stars",
         "on the roof","in the jungle","at the zoo","in the library","through the tunnel","on a cloud",
         "beside the cake","in the kitchen","up a tall tree","at the beach","in the cupboard","on the stage"]
};
var ORDER = [
  {kind:"adj",  label:"adjective"},
  {kind:"noun", label:"noun"},
  {kind:"verb", label:"verb"},
  {kind:"adv",  label:"adverb"},
  {kind:"prep", label:"where"}
];
// Extra Christmas and summer-holiday words, added to the lists when the Christmas switch is on.
var XMAS = {
  adj:  ["merry","snowy","twinkly","frosty","jingly","sunny","sandy","sunburnt","festive","sweet","glittery","toasty"],
  noun: ["reindeer","Santa","elf","Christmas tree","candy cane","gingerbread man","present","sleigh","surfboard","beach ball","ice cream","watermelon","crab","snowflake"],
  verb: ["jingles","unwraps","decorates","surfs","splashes","melts","sunbathes","sings carols","delivers presents","builds sandcastles","licks an ice cream","hangs a stocking"],
  adv:  ["merrily","festively","excitedly","joyfully","warmly","brightly","coolly","sweetly","sparkly"],
  prep: ["under the Christmas tree","on the sleigh","at the North Pole","by the fireplace","on the sandy beach","in the sunshine","next to the presents","in the snow","at the Christmas party","on a surfboard","in the paddling pool","on Santa's roof","at the barbecue","in the sea"]
};
var xmasOn = false;
var state = {}, locked = {};
var box = document.getElementById("sentence");

var LOCK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path class="shackle" d="M8 10V7a4 4 0 0 1 8 0v3"/><rect x="5" y="10" width="14" height="10" rx="2.5"/></svg>';

function pick(kind){
  var list = WORDS[kind].concat(xmasOn ? XMAS[kind] : []), w, tries = 0;
  do { w = list[Math.floor(Math.random()*list.length)]; tries++; } while (w === state[kind] && tries < 10);
  return w;
}
function el(tag, cls, text){
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}
function build(){
  box.innerHTML = "";
  box.appendChild(el("span","fixed","The"));
  ORDER.forEach(function(o, i){
    var slot = el("div","slot"); slot.dataset.kind = o.kind;
    var word = el("div","word"); word.id = "w-"+o.kind;
    var lock = el("button","lock"); lock.type = "button";
    lock.id = "l-"+o.kind;
    lock.setAttribute("aria-pressed","false");
    lock.setAttribute("aria-label","Keep this "+o.label);
    lock.innerHTML = LOCK_SVG + '<span>Keep</span>';
    lock.addEventListener("click", function(){
      locked[o.kind] = !locked[o.kind];
      lock.setAttribute("aria-pressed", locked[o.kind] ? "true" : "false");
      lock.lastChild.textContent = locked[o.kind] ? "Kept" : "Keep";
    });
    slot.appendChild(word); slot.appendChild(lock);
    box.appendChild(slot);
    if (i === 1) { /* nothing extra */ }
  });
  var dot = el("span","fixed","."); box.appendChild(dot);
}
function roll(){
  ORDER.forEach(function(o){
    if (locked[o.kind] && state[o.kind]) return;
    state[o.kind] = pick(o.kind);
    var w = document.getElementById("w-"+o.kind);
    w.textContent = state[o.kind];
    w.classList.remove("pop"); void w.offsetWidth; w.classList.add("pop");
  });
}
build();
roll();
document.getElementById("go").addEventListener("click", roll);
var xbtn = document.getElementById("xmas");
xbtn.addEventListener("click", function(){
  xmasOn = !xmasOn;
  xbtn.setAttribute("aria-pressed", xmasOn ? "true" : "false");
  document.getElementById("xmasLabel").textContent = "Christmas words: " + (xmasOn ? "On" : "Off");
  roll();
});
